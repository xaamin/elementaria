export type JsxPropValue =
  string | boolean | { expression: string } | undefined;

const maxWidth = 80;

function attribute(name: string, value: JsxPropValue) {
  if (value === undefined || value === false) {
    return null;
  }

  if (value === true) {
    return name;
  }

  if (typeof value === 'string') {
    return `${name}="${value}"`;
  }

  return `${name}={${value.expression}}`;
}

/**
 * Serializes a JSX element following the repository Prettier style
 * (`singleAttributePerLine`): one line when it has at most one prop and fits,
 * one prop per line otherwise. `false` and `undefined` props are omitted.
 */
export function jsxElement(
  tag: string,
  props: Record<string, JsxPropValue>,
  children = '',
  indent = 0,
) {
  const pad = ' '.repeat(indent);
  const attributes = Object.entries(props)
    .map(([name, value]) => attribute(name, value))
    .filter((value): value is string => value !== null);
  const opening = [tag, ...attributes].join(' ');
  const inline = children
    ? `${pad}<${opening}>${children}</${tag}>`
    : `${pad}<${opening} />`;

  if (
    attributes.length <= 1 &&
    !children.includes('\n') &&
    inline.length <= maxWidth
  ) {
    return inline;
  }

  const body = children
    .split('\n')
    .map((line) => (line ? `${pad}  ${line}` : line))
    .join('\n');

  const lines =
    attributes.length <= 1
      ? [`${pad}<${opening}${children ? '>' : ' />'}`]
      : [
          `${pad}<${tag}`,
          ...attributes.map((value) => `${pad}  ${value}`),
          `${pad}${children ? '>' : '/>'}`,
        ];

  if (!children) {
    return lines.join('\n');
  }

  return [...lines, body, `${pad}</${tag}>`].join('\n');
}

export interface ExampleSourceOptions {
  /** Module-level code between the imports and the component (types, data). */
  preamble?: string;
  /** Statements of the component before `return` (hooks, handlers). */
  body?: string;
}

function indentLines(code: string, spaces: number) {
  const pad = ' '.repeat(spaces);

  return code
    .split('\n')
    .map((line) => (line ? `${pad}${line}` : line))
    .join('\n');
}

/** Wraps a JSX element in a complete, copyable example component. */
export function exampleSource(
  imports: readonly string[],
  element: string,
  { preamble, body }: ExampleSourceOptions = {},
) {
  return [
    ...imports,
    '',
    ...(preamble ? [preamble.trim(), ''] : []),
    'export function Example() {',
    ...(body ? [indentLines(body.trim(), 2), ''] : []),
    '  return (',
    indentLines(element, 4),
    '  );',
    '}',
    '',
  ].join('\n');
}
