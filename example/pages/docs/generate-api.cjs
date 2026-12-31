// Generates `api.json` for each documented `components/ui` folder: the props
// of its exported public types, resolved with the TypeScript checker for
// native (`types.ts`) and web (`types.web.ts`) module resolution, and the
// sources of its examples.
//
// `npm start`, `npm test` and `npm run export:web` run it first; Git ignores
// api.json.
//
//   npm run docs:api
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');

// The documented components are the ones of the registry.
const registry = path.resolve(root, '../registry');

// `components/ui` folders named by the `folder` of each
// `pages/docs/<slug>/<name>Doc.tsx`.
function readFolders() {
  const found = new Set();

  for (const slug of fs.readdirSync(__dirname)) {
    const directory = path.join(__dirname, slug);

    if (!fs.statSync(directory).isDirectory()) {
      continue;
    }

    for (const file of fs.readdirSync(directory)) {
      if (!file.endsWith('Doc.tsx')) {
        continue;
      }

      const source = fs.readFileSync(path.join(directory, file), 'utf8');
      const match = source.match(/^\s*folder: '([^']+)',/m);

      if (match) {
        found.add(match[1]);
      }
    }
  }

  return [...found].sort();
}

const folders = readFolders();
const output = path.join(__dirname, 'api.json');

function readCompilerOptions() {
  const configPath = path.join(root, 'tsconfig.json');
  const { config } = ts.readConfigFile(configPath, ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);

  return options;
}

function relative(file) {
  const base = file.startsWith(registry + path.sep) ? registry : root;

  return path.relative(base, file).split(path.sep).join('/');
}

// `node_modules/react-native/...` -> `react-native`.
function packageOf(file) {
  const parts = relative(file).split('/');
  const index = parts.lastIndexOf('node_modules');

  if (index === -1) {
    return null;
  }

  const name = parts[index + 1];

  if (name.startsWith('@')) {
    return `${name}/${parts[index + 2]}`;
  }

  return name;
}

function cleanType(text) {
  return text
    .replace(/ \| undefined$/, '')
    .replace(/^undefined \| /, '')
    .replace(/import\("[^"]+"\)\./g, '');
}

function jsDoc(checker, symbol) {
  return ts
    .displayPartsToString(symbol.getDocumentationComment(checker))
    .trim();
}

// Default values written as destructuring initializers of a parameter (or of
// `const { ... } = props`) whose type annotation names the props type.
function collectDefaults(program, folder) {
  const defaults = {};
  const directory = path.join(registry, 'components/ui', folder);

  const record = (typeName, pattern, sourceFile) => {
    for (const element of pattern.elements) {
      if (!element.initializer || element.dotDotDotToken) {
        continue;
      }

      const name = (element.propertyName ?? element.name).getText(sourceFile);

      defaults[typeName] ??= {};
      defaults[typeName][name] = element.initializer.getText(sourceFile);
    }
  };

  for (const sourceFile of program.getSourceFiles()) {
    if (
      !sourceFile.fileName.startsWith(directory + path.sep) ||
      sourceFile.fileName.includes('.test.')
    ) {
      continue;
    }

    const visit = (node) => {
      if (ts.isFunctionLike(node)) {
        for (const parameter of node.parameters ?? []) {
          if (
            !parameter.type ||
            !ts.isTypeReferenceNode(parameter.type) ||
            !ts.isIdentifier(parameter.type.typeName)
          ) {
            continue;
          }

          const typeName = parameter.type.typeName.text;

          if (ts.isObjectBindingPattern(parameter.name)) {
            record(typeName, parameter.name, sourceFile);
          }

          if (ts.isIdentifier(parameter.name) && node.body) {
            const parameterName = parameter.name.text;

            const visitBody = (child) => {
              if (
                ts.isVariableDeclaration(child) &&
                ts.isObjectBindingPattern(child.name) &&
                child.initializer &&
                ts.isIdentifier(child.initializer) &&
                child.initializer.text === parameterName
              ) {
                record(typeName, child.name, sourceFile);
              }

              ts.forEachChild(child, visitBody);
            };

            ts.forEachChild(node.body, visitBody);
          }
        }
      }

      ts.forEachChild(node, visit);
    };

    visit(sourceFile);
  }

  return defaults;
}

// Name of the interface or type alias that declares an inherited prop.
function ownerName(node) {
  let current = node.parent;

  while (current) {
    if (
      ts.isInterfaceDeclaration(current) ||
      ts.isTypeAliasDeclaration(current) ||
      ts.isClassLike(current)
    ) {
      return current.name?.text;
    }

    current = current.parent;
  }

  return undefined;
}

// Prefer the type as written in the source; resolve it with the checker when
// it depends on `typeof` expressions that are meaningless out of context.
function propertyTypeText(checker, property, declaration) {
  const written = declaration.type?.getText();

  if (written && !written.includes('typeof')) {
    return written.replace(/\s+/g, ' ');
  }

  const type = checker.getTypeOfSymbolAtLocation(property, declaration);

  return cleanType(
    checker.typeToString(
      type,
      undefined,
      ts.TypeFormatFlags.NoTruncation |
        ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    ),
  );
}

function describeType(checker, symbol, defaults) {
  const declaration = symbol.declarations?.[0];
  const type = checker.getDeclaredTypeOfSymbol(symbol);
  const props = [];
  const inherits = {};

  for (const property of checker.getPropertiesOfType(type)) {
    const propertyDeclaration = property.declarations?.[0];

    if (!propertyDeclaration) {
      continue;
    }

    const file = propertyDeclaration.getSourceFile().fileName;
    const origin = packageOf(file);

    // Inherited props are summarized by package and declaring type.
    if (origin) {
      const owner = ownerName(propertyDeclaration);

      inherits[origin] ??= {};
      inherits[origin][owner ?? 'Otros'] ??= [];
      inherits[origin][owner ?? 'Otros'].push(property.name);
      continue;
    }

    props.push({
      name: property.name,
      type: propertyTypeText(checker, property, propertyDeclaration),
      required: (property.flags & ts.SymbolFlags.Optional) === 0,
      default: defaults[property.name] ?? null,
      description: jsDoc(checker, property),
    });
  }

  for (const groups of Object.values(inherits)) {
    for (const names of Object.values(groups)) {
      names.sort();
    }
  }

  return {
    declaration: declaration ? declaration.getText().trim() : null,
    source: declaration ? relative(declaration.getSourceFile().fileName) : null,
    props,
    inherits,
  };
}

function describePlatform(moduleSuffixes) {
  const options = { ...readCompilerOptions(), moduleSuffixes, noEmit: true };
  const entries = folders.map((folder) =>
    path.join(registry, 'components/ui', folder, 'index.tsx'),
  );
  const program = ts.createProgram(entries, options);
  const checker = program.getTypeChecker();
  const result = {};

  for (const [index, folder] of folders.entries()) {
    const sourceFile = program.getSourceFile(entries[index]);
    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    const defaults = collectDefaults(program, folder);
    const types = {};
    const values = [];

    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported;

      if (symbol.flags & ts.SymbolFlags.Value) {
        values.push(exported.name);
      }

      if (
        symbol.flags &
        (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)
      ) {
        types[exported.name] = describeType(
          checker,
          symbol,
          defaults[symbol.name] ?? defaults[exported.name] ?? {},
        );
      }
    }

    result[folder] = { exports: values.sort(), types };
  }

  return result;
}

// Sources of `pages/docs/<slug>/examples/*.tsx`, shown next to each example.
function readExamples() {
  const examples = {};

  for (const slug of fs.readdirSync(__dirname).sort()) {
    const directory = path.join(__dirname, slug, 'examples');

    if (!fs.existsSync(directory)) {
      continue;
    }

    examples[slug] = {};

    for (const file of fs.readdirSync(directory).sort()) {
      if (!file.endsWith('.tsx') || file.includes('.test.')) {
        continue;
      }

      examples[slug][path.basename(file, '.tsx')] = fs.readFileSync(
        path.join(directory, file),
        'utf8',
      );
    }
  }

  return examples;
}

const api = {
  native: describePlatform(['']),
  web: describePlatform(['.web', '']),
  examples: readExamples(),
};

const content = JSON.stringify(api, null, 2) + '\n';

fs.writeFileSync(output, content);
console.log(`Referencia de API generada para ${folders.length} carpetas.`);
