import { Image, type ImageProps } from '@/components/ui/image';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ImageCustomSize } from './examples/ImageCustomSize';
import { ImageResizeMode } from './examples/ImageResizeMode';
import { ImageRounded } from './examples/ImageRounded';
import { ImageSizes } from './examples/ImageSizes';

const imageUrl = 'https://placehold.co/512x512/png';

function playgroundProps(values: ControlValues) {
  return {
    src: imageUrl,
    alt: String(values.alt),
    size: values.size === 'md' ? undefined : String(values.size),
    resizeMode:
      values.resizeMode === 'cover'
        ? undefined
        : (String(values.resizeMode) as ImageProps['resizeMode']),
    className: values.rounded === true ? 'rounded-full' : undefined,
  };
}

export const imageDoc: ComponentDoc = {
  slug: 'image',
  folder: 'image',
  name: 'Image',
  description:
    'Imagen con una escala de tamanos del tema. Recibe la fuente en `src`: una URL se convierte en `{ uri }` y un recurso local u objeto se usa tal cual.',
  importStatement: "import { Image } from '@/components/ui/image';",
  anatomy: '<Image src="..." alt="..." />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'],
        default: 'md',
      },
      {
        type: 'select',
        name: 'resizeMode',
        options: ['cover', 'contain', 'stretch', 'center'],
        default: 'cover',
      },
      { type: 'boolean', name: 'rounded', default: false },
      { type: 'text', name: 'alt', default: 'Imagen de ejemplo' },
    ],
    render: (values) => <Image {...playgroundProps(values)} />,
    code: (values) =>
      exampleSource(
        ["import { Image } from '@/components/ui/image';"],
        jsxElement('Image', playgroundProps(values)),
      ),
  },
  members: [
    {
      name: 'Image',
      propsType: 'ImageProps',
      description:
        'Envuelve la `Image` de React Native con la plantilla de Gluestack: traduce `src` a `source`, aplica la escala de `size` y `max-w-full`, y usa `alt` como nombre accesible.',
      defaults: { size: "'md' (h-20 w-20)" },
      props: {
        src: 'Fuente obligatoria. Un string se convierte en `{ uri: src }`; un `require(...)` u objeto `{ uri, headers }` se pasa como `source`.',
        alt: 'Texto alternativo y nombre accesible. Si falta, la primitiva muestra una advertencia en consola.',
        size: 'Dimensiones: `2xs` 24 px, `xs` 40, `sm` 64, `md` 80, `lg` 96, `xl` 128, `2xl` 256, `full` ancho y alto completos, `none` sin dimensiones para definirlas con `className`.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div role="img" aria-label={alt}> con <img alt={alt} /> </div>',
    },
    { platform: 'Android / iOS', output: '<Image role="img" />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia con rol `img` y el nombre de `alt`; describe el contenido de la imagen, no su formato.',
        'En web, `alt` tambien se aplica a la `img` oculta que permite el menu contextual del navegador.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Usa `src`, no `source`: el `source` generado se aplica despues de tus props y lo reemplaza.',
        'Sin `src` no renderiza nada y muestra una advertencia en consola.',
        'Las dimensiones de `style` se ignoran: la primitiva reemplaza `style`. Para un tamano propio usa `size="none"` con clases, por ejemplo `h-40 w-full`.',
        'En Android e iOS una URL remota necesita dimensiones explicitas; con `size="none"` define ancho y alto con clases.',
      ],
    },
  ],
  examples: [
    {
      id: 'ImageSizes',
      title: 'Tamanos',
      description: 'Escala de `size`; `md` es el valor por defecto.',
      Component: ImageSizes,
    },
    {
      id: 'ImageCustomSize',
      title: 'Tamano personalizado',
      description: '`size="none"` permite definir las dimensiones con clases.',
      Component: ImageCustomSize,
    },
    {
      id: 'ImageResizeMode',
      title: 'Ajuste',
      description: '`resizeMode` controla como se ajusta la imagen a su caja.',
      Component: ImageResizeMode,
    },
    {
      id: 'ImageRounded',
      title: 'Esquinas redondeadas',
      description: 'Radios del tema con `className`.',
      Component: ImageRounded,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#image',
};
