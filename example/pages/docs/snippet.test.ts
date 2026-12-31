import { expect, test } from '@jest/globals';

import { exampleSource, jsxElement } from './snippet';

test('deja en una línea los elementos con una prop y omite las props en false', () => {
  expect(jsxElement('Button', { outline: true, block: false }, 'Ok')).toBe(
    '<Button outline>Ok</Button>',
  );
});

test('pone una prop por línea cuando el elemento tiene varias props', () => {
  expect(
    jsxElement(
      'Button',
      {
        size: 'sm',
        outline: true,
        onPress: { expression: '() => {}' },
      },
      'Guardar',
    ),
  ).toBe(
    [
      '<Button',
      '  size="sm"',
      '  outline',
      '  onPress={() => {}}',
      '>',
      '  Guardar',
      '</Button>',
    ].join('\n'),
  );
});

test('envuelve el elemento en un componente que se puede copiar', () => {
  expect(exampleSource(["import { A } from 'a';"], '<A />')).toBe(
    [
      "import { A } from 'a';",
      '',
      'export function Example() {',
      '  return (',
      '    <A />',
      '  );',
      '}',
      '',
    ].join('\n'),
  );
});

test('coloca el código del módulo y las instrucciones del componente alrededor del elemento', () => {
  expect(
    exampleSource(["import { A } from 'a';"], '<A value={value} />', {
      preamble: 'const items = [1, 2];',
      body: 'const [value, setValue] = useState(1);',
    }),
  ).toBe(
    [
      "import { A } from 'a';",
      '',
      'const items = [1, 2];',
      '',
      'export function Example() {',
      '  const [value, setValue] = useState(1);',
      '',
      '  return (',
      '    <A value={value} />',
      '  );',
      '}',
      '',
    ].join('\n'),
  );
});
