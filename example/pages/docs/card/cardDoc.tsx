import type { ComponentDoc } from '../types';
import { CardBasic } from './examples/CardBasic';
import { CardMetric } from './examples/CardMetric';
import { CardWithActions } from './examples/CardWithActions';
import { CardWithImage } from './examples/CardWithImage';

const colorProp =
  'Declarada por compatibilidad; se reenvia al contenedor sin convertirse en clases. Expresa el color con `className`.';

export const cardDoc: ComponentDoc = {
  slug: 'card',
  folder: 'card',
  name: 'Card',
  description:
    'Contenedor compuesto para agrupar contenido relacionado: titulo, imagen, texto y acciones. Es una columna (`VStack`) sin estilos propios: el aspecto de tarjeta se define con clases.',
  importStatement: "import { Card } from '@/components/ui/card';",
  anatomy: [
    '<Card>',
    '  <Card.Image />',
    '  <Card.Body>',
    '    <Card.Title />',
    '    <Card.Text />',
    '  </Card.Body>',
    '  <Card.Footer />',
    '</Card>',
  ].join('\n'),
  members: [
    {
      name: 'Card',
      propsType: 'CardProps',
      description:
        'Raiz de la tarjeta. Renderiza `VStack` (o el componente de `as`) y le reenvia todas las props y la `ref`.',
      defaults: { as: 'VStack' },
      props: {
        as: 'Componente que reemplaza al `VStack` raiz, por ejemplo `Box` o `HStack`.',
        className:
          'Clases del contenedor: borde, fondo, radio, padding y separacion.',
        children: 'Contenido de la tarjeta.',
        bg: colorProp,
        border: colorProp,
        text: colorProp,
        body: 'Declarada por compatibilidad; no agrega padding. Usa `Card.Body` o `className`.',
        variant: 'Declarada por compatibilidad; no tiene efecto visual.',
        size: 'Declarada por compatibilidad; no tiene efecto visual.',
      },
    },
    {
      name: 'Card.Body',
      propsType: 'CardBodyProps',
      description:
        'Columna (`VStack`) para el contenido principal. Admite `space` y `reversed` del stack.',
      props: {
        space: 'Separacion entre hijos: `xs` (`gap-1`) a `4xl` (`gap-8`).',
        reversed: 'Invierte el orden de la columna.',
      },
    },
    {
      name: 'Card.Title',
      propsType: 'CardTitleProps',
      description:
        'Titulo de la tarjeta; es un `Heading` con su misma API. `size` define tambien el nivel del encabezado.',
      defaults: { size: "'lg' (h4)" },
      props: {
        size: 'Escala y nivel del encabezado: `5xl` a `3xl` h1, `2xl` h2, `xl` h3, `lg` h4, `md` h5, `sm` y `xs` h6.',
        bold: 'Agrega `font-medium`; el titulo ya es negrita.',
        italic: 'Texto en cursiva.',
        underline: 'Texto subrayado.',
        strikeThrough: 'Texto tachado.',
        highlight: 'Fondo amarillo fijo.',
        isTruncated: 'Agrega la clase `truncate`.',
        sub: 'Reduce el texto a `text-xs`.',
        as: 'Componente que reemplaza al encabezado; se pierde el nivel h1-h6.',
      },
    },
    {
      name: 'Card.Image',
      propsType: 'CardImageProps',
      description:
        'Imagen de la tarjeta. Recibe una URL en `src`, que se convierte en `{ uri: src }`.',
      defaults: { size: "'md' (h-20 w-20)" },
      props: {
        src: 'URL de la imagen. Solo acepta strings; para recursos locales usa `Image`.',
        alt: 'Texto alternativo y nombre accesible de la imagen.',
        size: 'Escala de `Image`: `2xs` a `2xl`, `full` o `none`. Usa `size="none"` para dimensionar con `className`.',
        className: 'Clases de la imagen, por ejemplo `h-40 w-full`.',
        bsPrefix: 'Declarada por compatibilidad; no tiene efecto.',
      },
    },
    {
      name: 'Card.Text',
      propsType: 'CardTextProps',
      description:
        'Fila (`HStack`) para el texto de la tarjeta. No envuelve texto libre: coloca dentro un `Text`.',
      defaults: { as: 'HStack' },
      props: {
        as: 'Componente que reemplaza al `HStack`, por ejemplo `VStack` para varias lineas apiladas.',
        className: 'Clases de la fila.',
        children: 'Contenido; el texto debe ir dentro de `Text`.',
        space: 'Separacion entre hijos: `xs` (`gap-1`) a `4xl` (`gap-8`).',
        reversed: 'Invierte el orden de la fila.',
      },
    },
    {
      name: 'Card.Footer',
      propsType: 'CardActionsProps',
      description:
        'Fila (`HStack`) para las acciones de la tarjeta. Tambien se exporta como `CardActions` desde `Card.tsx`.',
      props: {
        space: 'Separacion entre hijos: `xs` (`gap-1`) a `4xl` (`gap-8`).',
        reversed: 'Invierte el orden de la fila.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div />' },
    { platform: 'Android / iOS', output: '<View />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La tarjeta no tiene rol propio; su estructura se anuncia por el contenido. `Card.Title` se anuncia como encabezado.',
        'Elige el `size` de `Card.Title` acorde a la jerarquia de la pantalla: en un listado bajo un h2, usa `lg` (h4) o `xl` (h3).',
        'Declara `alt` en `Card.Image`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No aplica borde, fondo, radio ni padding: definelos con tokens del tema en `className`, por ejemplo `rounded-lg border border-outline-200 bg-background-0 p-4`.',
        '`Card.Image` usa por defecto el tamano `md` de `Image` (80 px); para una portada usa `size="none"` con clases de ancho y alto.',
        'Con una imagen en el borde superior agrega `overflow-hidden` a la raiz para recortarla con el radio.',
        'La tarjeta no gestiona `onPress`; para hacerla pulsable envuelvela en `Pressable` con un `accessibilityLabel`.',
      ],
    },
  ],
  examples: [
    {
      id: 'CardBasic',
      title: 'Basica',
      description: 'Titulo y texto con el aspecto de tarjeta en `className`.',
      Component: CardBasic,
    },
    {
      id: 'CardWithImage',
      title: 'Con imagen',
      description:
        '`Card.Image` como portada con `size="none"` y clases de tamano.',
      Component: CardWithImage,
    },
    {
      id: 'CardWithActions',
      title: 'Con acciones',
      description: '`Card.Footer` agrupa los botones de la tarjeta.',
      Component: CardWithActions,
    },
    {
      id: 'CardMetric',
      title: 'Metricas',
      description: 'Tarjetas compactas para indicadores de un tablero.',
      Component: CardMetric,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#card',
};
