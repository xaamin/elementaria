// Comprueba los tipos de un tsconfig sin reportar diagnósticos de
// node_modules ni de components/z (código de terceros que no mantenemos).
// Uso: node scripts/typecheck.cjs [-p <tsconfig>]
const path = require('node:path');
const ts = require('typescript');

const IGNORED = [
  `${path.sep}node_modules${path.sep}`,
  `${path.sep}components${path.sep}z${path.sep}`,
];

const projectFlag = process.argv.indexOf('-p');
const configPath = path.resolve(
  projectFlag === -1 ? 'tsconfig.json' : process.argv[projectFlag + 1],
);

const host = {
  getCanonicalFileName: (fileName) => fileName,
  getCurrentDirectory: ts.sys.getCurrentDirectory,
  getNewLine: () => ts.sys.newLine,
};

const isIgnored = (fileName) => {
  const normalized = path.resolve(fileName);

  return IGNORED.some((segment) => normalized.includes(segment));
};

const config = ts.getParsedCommandLineOfConfigFile(
  configPath,
  { noEmit: true },
  {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
      console.error(ts.formatDiagnostic(diagnostic, host));
      process.exit(2);
    },
  },
);

const programOptions = {
  rootNames: config.fileNames,
  options: config.options,
  projectReferences: config.projectReferences,
};

// Con `incremental` reutiliza y actualiza el tsBuildInfoFile, como tsc.
const program = config.options.incremental
  ? ts.createIncrementalProgram(programOptions)
  : ts.createProgram(programOptions);

const checked = program
  .getSourceFiles()
  .filter((sourceFile) => !isIgnored(sourceFile.fileName));

const diagnostics = [
  ...config.errors,
  ...program.getOptionsDiagnostics(),
  ...program.getGlobalDiagnostics(),
  ...checked.flatMap((sourceFile) => [
    ...program.getSyntacticDiagnostics(sourceFile),
    ...program.getSemanticDiagnostics(sourceFile),
  ]),
].filter(
  (diagnostic) => !diagnostic.file || !isIgnored(diagnostic.file.fileName),
);

if (config.options.incremental) {
  program.emitBuildInfo();
}

const errors = diagnostics.filter(
  (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
);

if (diagnostics.length > 0) {
  console.log(
    ts.formatDiagnosticsWithColorAndContext(diagnostics, host).trimEnd(),
  );
}

const errorLabel = errors.length === 1 ? 'error' : 'errores';

console.log(
  `\n${errors.length} ${errorLabel} en ${checked.length} archivos revisados (se omiten node_modules y components/z).`,
);

process.exit(errors.length > 0 ? 1 : 0);
