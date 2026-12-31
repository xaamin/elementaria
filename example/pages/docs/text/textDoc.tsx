import { Text } from '@/components/ui/text';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { TextColors } from './examples/TextColors';
import { TextNested } from './examples/TextNested';
import { TextSizes } from './examples/TextSizes';
import { TextStyles } from './examples/TextStyles';
import { TextTruncated } from './examples/TextTruncated';

const sizes = [
  '2xs',
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
];

function playgroundProps(values: ControlValues) {
  return {
    size: values.size === 'md' ? undefined : String(values.size),
    bold: values.bold === true,
    italic: values.italic === true,
    underline: values.underline === true,
    strikeThrough: values.strikeThrough === true,
    highlight: values.highlight === true,
    sub: values.sub === true,
    isTruncated: values.isTruncated === true,
  };
}

export const textDoc: ComponentDoc = {
  slug: 'text',
  folder: 'text',
  name: 'Text',
  description:
    'Texto de parrafos, etiquetas y valores. Ofrece una escala tipografica con `size` y variantes booleanas de estilo; el color y el peso se ajustan con tokens del tema en `className`.',
  importStatement: "import { Text } from '@/components/ui/text';",
  anatomy: '<Text />',
  playground: {
    controls: [
      { type: 'select', name: 'size', options: sizes, default: 'md' },
      { type: 'boolean', name: 'bold', default: false },
      { type: 'boolean', name: 'italic', default: false },
      { type: 'boolean', name: 'underline', default: false },
      { type: 'boolean', name: 'strikeThrough', default: false },
      { type: 'boolean', name: 'highlight', default: false },
      { type: 'boolean', name: 'sub', default: false },
      { type: 'boolean', name: 'isTruncated', default: false },
      {
        type: 'text',
        name: 'children',
        default: 'Factura timbrada correctamente',
      },
    ],
    render: (values) => (
      <Text {...playgroundProps(values)}>
        {String(values.children) || 'Texto'}
      </Text>
    ),
    code: (values) =>
      exampleSource(
        ["import { Text } from '@/components/ui/text';"],
        jsxElement(
          'Text',
          playgroundProps(values),
          String(values.children) || 'Texto',
        ),
      ),
  },
  members: [
    {
      name: 'Text',
      propsType: 'TextProps',
      description:
        'Texto con la fuente de cuerpo (`font-body`) y color `text-foreground`. Es la primitiva de Gluestack expuesta con un contrato congelado, sin logica adicional.',
      defaults: { size: "'md' (text-base)" },
      props: {
        size: 'Escala tipografica: `2xs`, `xs`, `sm`, `md` (`text-base`), `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl` y `6xl`. Un valor fuera de la escala no agrega clase de tamano.',
        bold: 'Texto en negrita (`font-medium`).',
        italic: 'Texto en cursiva.',
        underline: 'Texto subrayado.',
        strikeThrough: 'Texto tachado (`line-through`).',
        highlight:
          'Fondo amarillo fijo (`bg-yellow-500`); no usa un token del tema.',
        isTruncated:
          'Solo web (`web:truncate`): una sola linea con puntos suspensivos. En nativo usar `numberOfLines`.',
        sub: 'Reduce el texto a `text-xs`; no aplica semantica de subindice.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<span />' },
    { platform: 'Android / iOS', output: '<Text />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se lee como texto plano, sin rol; para titulos de seccion usa `Heading`, que se anuncia como encabezado.',
        'No comuniques un estado solo con color (`text-error-600`): acompanalo de un mensaje o icono con significado.',
        '`highlight` usa un amarillo fijo; comprueba el contraste en modo oscuro.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Los contenedores (`View`, `Box`, stacks, `Pressable`) no envuelven texto libre: en nativo todo texto debe estar dentro de `Text`.',
        'Un `Text` anidado hereda el estilo del padre y permite resaltar fragmentos de un parrafo.',
        'En nativo conserva las props de `Text` de React Native (`numberOfLines`, `selectable`, `onPress`); en web recibe atributos y eventos de `span` y traduce `numberOfLines` a un recorte de lineas, `selectable` a `user-select` y `testID` a `data-testid`.',
        'No es el `Text` auxiliar de `components/ui/form`.',
      ],
    },
  ],
  examples: [
    {
      id: 'TextSizes',
      title: 'Tamanos',
      description: 'Escala de `size`; `md` es el valor por defecto.',
      Component: TextSizes,
    },
    {
      id: 'TextStyles',
      title: 'Estilos',
      description:
        'Variantes booleanas `bold`, `italic`, `underline`, `strikeThrough`, `highlight` y `sub`.',
      Component: TextStyles,
    },
    {
      id: 'TextColors',
      title: 'Colores',
      description: 'El color se expresa con tokens del tema en `className`.',
      Component: TextColors,
    },
    {
      id: 'TextNested',
      title: 'Texto anidado',
      description: 'Fragmentos con otro estilo dentro de un mismo parrafo.',
      Component: TextNested,
    },
    {
      id: 'TextTruncated',
      title: 'Truncado',
      description:
        '`isTruncated` corta en una linea en web; en nativo usa `numberOfLines`.',
      Component: TextTruncated,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#text-y-heading',
};
