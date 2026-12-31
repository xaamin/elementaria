import { Avatar } from '@/components/ui/avatar';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { AvatarComposed } from './examples/AvatarComposed';
import { AvatarCustomColors } from './examples/AvatarCustomColors';
import { AvatarSizes } from './examples/AvatarSizes';
import { AvatarWithBadge } from './examples/AvatarWithBadge';
import { AvatarWithImage } from './examples/AvatarWithImage';
import { AvatarWithName } from './examples/AvatarWithName';

const imageUrl = 'https://placehold.co/192x192/png';

function playgroundProps(values: ControlValues) {
  const withImage = values.image === true;

  return {
    size: values.size === 'md' ? undefined : String(values.size),
    src: withImage ? imageUrl : undefined,
    alt: withImage ? 'Foto de perfil' : undefined,
    text: String(values.text) || undefined,
    badge: values.badge === 'none' ? undefined : String(values.badge),
  };
}

export const avatarDoc: ComponentDoc = {
  slug: 'avatar',
  folder: 'avatar',
  name: 'Avatar',
  description:
    'Representacion circular de una persona o entidad. Con `text` muestra sus iniciales, con `src` una imagen y con `badge` un indicador de estado; tambien admite composicion manual con sus miembros.',
  importStatement: "import { Avatar } from '@/components/ui/avatar';",
  anatomy: [
    '<Avatar>',
    '  <Avatar.Text />',
    '  <Avatar.Image />',
    '  <Avatar.Badge />',
    '</Avatar>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
        default: 'md',
      },
      { type: 'text', name: 'text', default: 'Ana Lopez' },
      { type: 'boolean', name: 'image', default: false },
      {
        type: 'select',
        name: 'badge',
        options: ['none', 'success', 'error', 'warning', 'info'],
        default: 'none',
      },
    ],
    render: (values) => <Avatar {...playgroundProps(values)} />,
    code: (values) =>
      exampleSource(
        ["import { Avatar } from '@/components/ui/avatar';"],
        jsxElement('Avatar', playgroundProps(values)),
      ),
  },
  members: [
    {
      name: 'Avatar',
      propsType: 'AvatarProps',
      description:
        'Raiz circular (`rounded-full bg-muted`). Aplica las dimensiones de `size` y construye automaticamente la imagen, las iniciales y el indicador a partir de `src`, `text` y `badge`.',
      props: {
        size: 'Dimensiones de la raiz, las iniciales y el indicador: xs `w-6`, sm `w-8`, md `w-12`, lg `w-16`, xl `w-24`, 2xl `w-32`. Un valor fuera de la escala usa `md`.',
        src: 'Imagen del avatar. Un string se convierte en `{ uri: src }`; un `require(...)` u objeto se pasa como `source`.',
        alt: 'Nombre accesible de la imagen creada desde `src`.',
        text: 'Nombre a partir del cual se muestran hasta dos iniciales en mayusculas. Debe ser un string: otro contenido no genera iniciales.',
        textClassName:
          'Clases de las iniciales; se combinan con las del tamano.',
        badge:
          'Color del indicador: construye la clase `bg-${badge}-500`, por ejemplo `success`, `error`, `warning` o `info`.',
        className:
          'Clases de la raiz, por ejemplo un color de fondo; se combinan con las del tamano.',
        children:
          'Contenido adicional despues de la imagen, las iniciales y el indicador automaticos.',
      },
    },
    {
      name: 'Avatar.Text',
      propsType: 'AvatarFallbackTextProps',
      description:
        'Iniciales de respaldo. Si su hijo es un string muestra las primeras letras de hasta dos palabras en mayusculas; otro contenido no se muestra. Tambien se exporta como `AvatarFallbackText`.',
      props: {
        size: 'Se acepta por compatibilidad; la plantilla no define tamanos. Usa `className`, por ejemplo `text-3xl`.',
      },
    },
    {
      name: 'Avatar.Image',
      propsType: 'AvatarImageProps',
      description:
        'Imagen que cubre la raiz (`absolute h-full w-full rounded-full`, `resizeMode="cover"`). Recibe `source`, no el atajo `src`. Si la carga falla se retira y quedan visibles las iniciales. Tambien se exporta como `AvatarImage`.',
    },
    {
      name: 'Avatar.Badge',
      propsType: 'AvatarBadgeProps',
      description:
        'Indicador circular en la esquina inferior derecha, verde por defecto (`bg-green-500`, `h-3 w-3`). Su color y tamano se ajustan con `className`. Tambien se exporta como `AvatarBadge`.',
      props: {
        size: 'Se acepta por compatibilidad; la plantilla no define tamanos. Usa `className`, por ejemplo `h-6 w-6`.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div> con <div role="img" /> e iniciales </div>',
    },
    {
      platform: 'Android / iOS',
      output: '<View> con <Image /> y <Text /> </View>',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La imagen se anuncia con rol `img` y el nombre de `alt`; declaralo siempre que uses `src` o `Avatar.Image`.',
        'Las iniciales se leen como texto. Si el avatar acompana al nombre completo, ese texto ya identifica a la persona.',
        'El indicador de `badge` no tiene texto: comunica el estado tambien con texto visible.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Con `src` y `text` se renderizan ambos: la imagen cubre las iniciales y, si falla la carga, quedan visibles como respaldo.',
        '`Avatar.Image` reemplaza su `onError` para ocultarse; no recibe tu callback.',
        'La clase de `badge` se construye dinamicamente: usa colores del tema cuya clase `bg-*-500` exista en el CSS generado.',
        'No combines `src` o `text` con hijos que dupliquen la imagen o las iniciales.',
      ],
    },
  ],
  examples: [
    {
      id: 'AvatarSizes',
      title: 'Tamanos',
      description: 'Escala de `size` con las iniciales generadas desde `text`.',
      Component: AvatarSizes,
    },
    {
      id: 'AvatarWithImage',
      title: 'Con imagen',
      description:
        '`src` muestra una imagen; `text` queda como respaldo si no carga.',
      Component: AvatarWithImage,
    },
    {
      id: 'AvatarWithBadge',
      title: 'Indicador de estado',
      description: '`badge` agrega un indicador con el color indicado.',
      Component: AvatarWithBadge,
    },
    {
      id: 'AvatarCustomColors',
      title: 'Colores',
      description:
        '`className` cambia el fondo y `textClassName` el color de las iniciales.',
      Component: AvatarCustomColors,
    },
    {
      id: 'AvatarComposed',
      title: 'Composicion',
      description:
        'Miembros `Avatar.Text`, `Avatar.Image` y `Avatar.Badge` con estilos propios.',
      Component: AvatarComposed,
    },
    {
      id: 'AvatarWithName',
      title: 'Con nombre',
      description: 'Avatar junto al nombre y correo de un usuario.',
      Component: AvatarWithName,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#avatar',
};
