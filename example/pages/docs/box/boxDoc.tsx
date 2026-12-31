import type { ComponentDoc } from '../types';
import { BoxAccessible } from './examples/BoxAccessible';
import { BoxBasic } from './examples/BoxBasic';
import { BoxCard } from './examples/BoxCard';
import { BoxPosition } from './examples/BoxPosition';

export const boxDoc: ComponentDoc = {
  slug: 'box',
  folder: 'box',
  name: 'Box',
  description:
    'Contenedor generico sin logica propia. Se estiliza con clases de NativeWind y tokens del tema; es la base para agrupar contenido cuando no hace falta expresar una direccion con `HStack` o `VStack`.',
  importStatement: "import { Box } from '@/components/ui/box';",
  anatomy: '<Box />',
  members: [
    {
      name: 'Box',
      propsType: 'BoxProps',
      description:
        'Contenedor de la plantilla de Gluestack. Acepta las props de `View` de React Native; en web las traduce a atributos DOM (`testID` a `data-testid`, `nativeID` a `id`).',
      props: {
        className:
          'Clases de NativeWind. En web se combinan con la base `flex flex-col relative min-w-0 min-h-0`; en nativo no hay clases base.',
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
        'No tiene rol ni nombre accesible por defecto: es un contenedor neutro.',
        'Para agrupar una region con nombre usa `role` con `aria-label` o `accessibilityLabel`. Acepta `aria-*` o las props `accessibility*` de React Native: en Android e iOS los `aria-*` se convierten a `accessibility*` y en web al reves (`platformAccessibilityProps` de `components/ui/accessibility`). El tipo web (props de `div`) solo declara los `aria-*`.',
        'El texto debe ir dentro de `Text`; `Box` no envuelve texto libre.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'En web la base agrega `flex flex-col relative z-0 min-w-0 min-h-0`; en nativo `View` ya es una columna flex.',
        'No interpreta props de estilo de otros sistemas como `bg="$primary500"`; usa `className="bg-primary-500"`.',
        'En web descarta props sin equivalente DOM (`hitSlop`, `collapsable`...) y aplana los arreglos de `style`. `onLayout` se emula con `ResizeObserver`: se invoca al montar y al cambiar el tamano.',
        'Para expresar direccion y espaciado prefiere `HStack` o `VStack` en lugar de repetir `flex-row` y `gap`.',
      ],
    },
  ],
  examples: [
    {
      id: 'BoxBasic',
      title: 'Basico',
      description: 'Fondo, padding y bordes redondeados con clases del tema.',
      Component: BoxBasic,
    },
    {
      id: 'BoxCard',
      title: 'Tarjeta',
      description: 'Borde y fondo semanticos que respetan el modo oscuro.',
      Component: BoxCard,
    },
    {
      id: 'BoxPosition',
      title: 'Posicionamiento',
      description:
        'Un `Box` relativo sirve de referencia para un hijo absoluto.',
      Component: BoxPosition,
    },
    {
      id: 'BoxAccessible',
      title: 'Region con nombre',
      description:
        '`role` y `aria-label` anuncian el grupo a la tecnologia asistiva.',
      Component: BoxAccessible,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#primitivas-de-disposicion',
};
