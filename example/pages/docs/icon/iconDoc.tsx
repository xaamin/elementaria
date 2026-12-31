import {
  AddIcon,
  BellIcon,
  CheckCircleIcon,
  Icon,
  InfoIcon,
  SearchIcon,
  StarIcon,
  TrashIcon,
} from '@/components/ui/icon';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { IconCatalog } from './examples/IconCatalog';
import { IconColors } from './examples/IconColors';
import { IconCustom } from './examples/IconCustom';
import { IconSizes } from './examples/IconSizes';
import { IconWithText } from './examples/IconWithText';

const glyphs = {
  SearchIcon,
  AddIcon,
  BellIcon,
  CheckCircleIcon,
  InfoIcon,
  StarIcon,
  TrashIcon,
};

type GlyphName = keyof typeof glyphs;

const glyphNames = Object.keys(glyphs) as GlyphName[];

const colors = [
  'text-foreground',
  'text-typography-500',
  'text-primary-600',
  'text-success-600',
  'text-warning-600',
  'text-error-600',
];

function playgroundProps(values: ControlValues) {
  return {
    size: values.size === 'md' ? undefined : String(values.size),
    className:
      values.className === 'text-foreground'
        ? undefined
        : String(values.className),
  };
}

export const iconDoc: ComponentDoc = {
  slug: 'icon',
  folder: 'icon',
  name: 'Icon',
  description:
    'Icono SVG con la escala de tamanos y el color del tema. Recibe en `as` uno de los iconos exportados por `@/components/ui/icon` o uno creado con `createIcon`.',
  importStatement: "import { Icon, SearchIcon } from '@/components/ui/icon';",
  anatomy: '<Icon as={SearchIcon} />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'as',
        options: glyphNames,
        default: 'SearchIcon',
      },
      {
        type: 'select',
        name: 'size',
        options: ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'],
        default: 'md',
      },
      {
        type: 'select',
        name: 'className',
        options: colors,
        default: 'text-foreground',
      },
    ],
    render: (values) => (
      <Icon
        as={glyphs[values.as as GlyphName]}
        {...playgroundProps(values)}
      />
    ),
    code: (values) => {
      const glyph = String(values.as);
      const names = ['Icon', glyph].sort((a, b) => a.localeCompare(b));

      return exampleSource(
        [`import { ${names.join(', ')} } from '@/components/ui/icon';`],
        jsxElement('Icon', {
          as: { expression: glyph },
          ...playgroundProps(values),
        }),
      );
    },
  },
  members: [
    {
      name: 'Icon',
      propsType: 'IconProps',
      description:
        'Dibuja el icono de `as` con la escala de `size` y el color `text-foreground`. La base agrega `fill-none pointer-events-none`.',
      defaults: { size: "'md' (18 px)" },
      props: {
        as: 'Icono a dibujar: un export de `@/components/ui/icon` (`SearchIcon`, `TrashIcon`...), uno creado con `createIcon` o un icono de Lucide. No acepta el nombre como string.',
        size: 'Escala: `2xs` 12 px, `xs` 14 px, `sm` 16 px, `md` 18 px, `lg` 20 px, `xl` 24 px. Un numero fija el tamano en pixeles.',
        className:
          'Clases del icono. El color se aplica con `text-*` (el trazo usa `currentColor`).',
        color: 'Color del icono como valor CSS o de React Native.',
        fill: 'Color de relleno del SVG.',
        stroke: 'Color del trazo del SVG.',
        height: 'Alto en pixeles; prefiere `size`.',
        width: 'Ancho en pixeles; prefiere `size`.',
        classNameColor:
          'Color resuelto desde la clase por NativeWind; uso interno de las primitivas.',
        style: 'Estilos en linea del SVG.',
        ref: 'Referencia al SVG.',
      },
    },
    {
      name: 'UIIcon',
      propsType: 'UIIconProps',
      description:
        'Icono sin estilos de la plantilla: no aplica la escala de `size` ni el color base. Util para integraciones que definen su propio estilo; en pantallas prefiere `Icon`.',
    },
  ],
  platforms: [
    { platform: 'Web', output: '<svg role="img" />' },
    { platform: 'Android / iOS', output: '<Svg /> (react-native-svg)' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El SVG tiene rol `img` pero no nombre accesible: es decorativo y su significado debe estar en el texto que lo acompana.',
        'En acciones solo con icono, el nombre va en el control (`Button` con `accessibilityLabel`), no en el icono.',
        'No comuniques un estado solo con el color del icono.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Ignora los eventos de puntero (`pointer-events-none`): envuelvelo en `Button` o `Pressable` para hacerlo interactivo.',
        'Dentro de `Button` y `Badge` usa `Button.Icon` y `Badge.Icon`, que heredan el color de la variante.',
        '`createIcon({ viewBox, d })` o `createIcon({ viewBox, path })` crea iconos nuevos sin wrappers por icono.',
        'Consulta `components/ui/icon/index.tsx` para la lista completa de iconos exportados.',
      ],
    },
  ],
  examples: [
    {
      id: 'IconSizes',
      title: 'Tamanos',
      description: 'Escala de `size` y un tamano numerico en pixeles.',
      Component: IconSizes,
    },
    {
      id: 'IconColors',
      title: 'Colores',
      description: 'El color se aplica con clases `text-*` del tema.',
      Component: IconColors,
    },
    {
      id: 'IconWithText',
      title: 'Con texto',
      description: 'Icono decorativo acompanado de un texto con significado.',
      Component: IconWithText,
    },
    {
      id: 'IconCatalog',
      title: 'Iconos disponibles',
      description: 'Algunos de los iconos exportados por el barrel.',
      Component: IconCatalog,
    },
    {
      id: 'IconCustom',
      title: 'Icono personalizado',
      description: '`createIcon` construye un icono a partir de un trazo SVG.',
      Component: IconCustom,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#icon',
};
