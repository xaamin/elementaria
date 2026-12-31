import { Heading } from '@/components/ui/heading';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { HeadingColors } from './examples/HeadingColors';
import { HeadingHierarchy } from './examples/HeadingHierarchy';
import { HeadingSizes } from './examples/HeadingSizes';
import { HeadingStyles } from './examples/HeadingStyles';
import { HeadingTruncated } from './examples/HeadingTruncated';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];

function playgroundProps(values: ControlValues) {
  return {
    size: values.size === 'lg' ? undefined : String(values.size),
    italic: values.italic === true,
    underline: values.underline === true,
    strikeThrough: values.strikeThrough === true,
    highlight: values.highlight === true,
    isTruncated: values.isTruncated === true,
  };
}

export const headingDoc: ComponentDoc = {
  slug: 'heading',
  folder: 'heading',
  name: 'Heading',
  description:
    'Titulo de pantallas, secciones y tarjetas. `size` define a la vez la escala tipografica y el nivel del encabezado (h1 a h6), por lo que cambiar el tamano tambien cambia la jerarquia.',
  importStatement: "import { Heading } from '@/components/ui/heading';",
  anatomy: '<Heading />',
  playground: {
    controls: [
      { type: 'select', name: 'size', options: sizes, default: 'lg' },
      { type: 'boolean', name: 'italic', default: false },
      { type: 'boolean', name: 'underline', default: false },
      { type: 'boolean', name: 'strikeThrough', default: false },
      { type: 'boolean', name: 'highlight', default: false },
      { type: 'boolean', name: 'isTruncated', default: false },
      { type: 'text', name: 'children', default: 'Resumen del mes' },
    ],
    render: (values) => (
      <Heading {...playgroundProps(values)}>
        {String(values.children) || 'Encabezado'}
      </Heading>
    ),
    code: (values) =>
      exampleSource(
        ["import { Heading } from '@/components/ui/heading';"],
        jsxElement(
          'Heading',
          playgroundProps(values),
          String(values.children) || 'Encabezado',
        ),
      ),
  },
  members: [
    {
      name: 'Heading',
      propsType: 'HeadingProps',
      description:
        'Encabezado en negrita con la fuente de titulos (`font-heading`) y color `text-foreground`. Es la primitiva de Gluestack expuesta con un contrato congelado, sin logica adicional.',
      defaults: { size: "'lg' (h4, text-xl)" },
      props: {
        size: 'Escala y nivel: `5xl`, `4xl` y `3xl` generan h1; `2xl` h2; `xl` h3; `lg` h4; `md` h5; `sm` y `xs` h6. Un valor fuera de la escala usa h4 sin clase de tamano.',
        bold: 'Agrega `font-medium`; el encabezado ya es negrita por defecto.',
        italic: 'Texto en cursiva.',
        underline: 'Texto subrayado.',
        strikeThrough: 'Texto tachado (`line-through`).',
        highlight:
          'Fondo amarillo fijo (`bg-yellow-500`); no usa un token del tema.',
        isTruncated:
          'Agrega la clase `truncate` (una sola linea con puntos suspensivos). En nativo preferir `numberOfLines`.',
        sub: 'Reduce el texto a `text-xs`; no aplica semantica de subindice.',
        as: 'Componente que reemplaza al encabezado mapeado. Recibe las clases calculadas y el resto de props; se pierde el nivel h1-h6.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<h1 /> ... <h6 /> segun size' },
    {
      platform: 'Android / iOS',
      output: '<Text accessibilityRole="header" />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'En web se anuncia como encabezado con el nivel que corresponde a `size`; el nombre accesible es su texto.',
        'En Android e iOS los niveles H1 a H6 de `@expo/html-elements` se anuncian con rol `header`, sin nivel.',
        'Elige `size` respetando la jerarquia de la pantalla: un solo h1 y niveles sin saltos. Para un titulo visualmente pequeno con nivel alto, ajusta la tipografia con `className`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'El color base es `text-foreground`; cambialo con tokens semanticos en `className`, por ejemplo `text-typography-500` o `text-primary-600`.',
        'Con `as` el elemento elegido recibe las clases y props; en nativo la `ref` no se reenvia en ese caso.',
        'No es el `Text` auxiliar de `components/ui/form`; para parrafos usa `Text` de `@/components/ui/text`.',
      ],
    },
  ],
  examples: [
    {
      id: 'HeadingSizes',
      title: 'Tamanos',
      description: 'Escala completa de `size`, de h1 (`5xl`) a h6 (`xs`).',
      Component: HeadingSizes,
    },
    {
      id: 'HeadingHierarchy',
      title: 'Jerarquia',
      description:
        'Niveles consecutivos (h2, h3, h4) acompanados de texto descriptivo.',
      Component: HeadingHierarchy,
    },
    {
      id: 'HeadingStyles',
      title: 'Estilos',
      description:
        '`italic`, `underline`, `strikeThrough` y `highlight` combinables.',
      Component: HeadingStyles,
    },
    {
      id: 'HeadingColors',
      title: 'Colores',
      description: 'El color se expresa con tokens del tema en `className`.',
      Component: HeadingColors,
    },
    {
      id: 'HeadingTruncated',
      title: 'Truncado',
      description: '`isTruncated` corta en una linea dentro de un ancho fijo.',
      Component: HeadingTruncated,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#text-y-heading',
};
