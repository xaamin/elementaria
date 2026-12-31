import { Center } from '@/components/ui/center';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { HStackAlignment } from './examples/HStackAlignment';
import { HStackResponsive } from './examples/HStackResponsive';
import { HStackReversed } from './examples/HStackReversed';
import { HStackSpace } from './examples/HStackSpace';
import { HStackWrap } from './examples/HStackWrap';

const items = ['1', '2', '3'];

function playgroundProps(values: ControlValues) {
  return {
    space: String(values.space),
    reversed: values.reversed === true,
    responsive: values.responsive === true,
  };
}

const itemSnippet = (item: string) =>
  jsxElement(
    'Center',
    { className: 'h-12 w-12 rounded-md bg-primary-100' },
    `<Text>${item}</Text>`,
  );

export const hstackDoc: ComponentDoc = {
  slug: 'hstack',
  folder: 'hstack',
  name: 'HStack',
  description:
    'Fila flex para disponer elementos horizontalmente. `space` aplica la escala de separacion compartida y `responsive` la convierte en columna en pantallas pequenas.',
  importStatement: "import { HStack } from '@/components/ui/hstack';",
  anatomy: '<HStack />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'space',
        options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'reversed', default: false },
      { type: 'boolean', name: 'responsive', default: false },
    ],
    render: (values) => (
      <HStack {...playgroundProps(values)}>
        {items.map((item) => (
          <Center
            key={item}
            className="h-12 w-12 rounded-md bg-primary-100"
          >
            <Text>{item}</Text>
          </Center>
        ))}
      </HStack>
    ),
    code: (values) =>
      exampleSource(
        [
          "import { Center } from '@/components/ui/center';",
          "import { HStack } from '@/components/ui/hstack';",
          "import { Text } from '@/components/ui/text';",
        ],
        jsxElement(
          'HStack',
          playgroundProps(values),
          items.map(itemSnippet).join('\n'),
        ),
      ),
  },
  members: [
    {
      name: 'HStack',
      propsType: 'HStackProps',
      description:
        'Fila de la plantilla de Gluestack (`flex-row`). Acepta las props de `View` de React Native; en web las traduce a atributos DOM. Reenvia `ref` al elemento raiz.',
      defaults: { responsive: 'false' },
      props: {
        space:
          'Separacion entre hijos: xs `gap-1`, sm `gap-2`, md `gap-3`, lg `gap-4`, xl `gap-5`, 2xl `gap-6`, 3xl `gap-7`, 4xl `gap-8`. Sin valor por defecto; otros valores no aplican clase.',
        reversed: 'Invierte el orden visual con `flex-row-reverse`.',
        responsive:
          'Con ventanas de menos de 640 px renderiza un `VStack` con las mismas props; desde 640 px vuelve a ser fila. Mide la ventana, no el contenedor.',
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
        'No tiene rol ni nombre accesible por defecto: solo dispone a sus hijos.',
        '`reversed` cambia el orden visual, no el orden de lectura ni el de tabulacion; mantenlo en contenido donde el orden no importe.',
        'El texto debe ir dentro de `Text`; `HStack` no envuelve texto libre.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Por defecto los hijos se estiran en alto (`items-stretch`); alinea con `items-center`, `justify-between`, etc. en `className`.',
        'No hace wrap: agrega `flex-wrap` cuando el contenido pueda exceder el ancho.',
        'Con `responsive` el cambio de fila a columna ocurre al redimensionar la ventana; con `reversed` la columna resultante tambien se invierte.',
        'En web descarta props sin equivalente DOM (`hitSlop`...) y aplana los arreglos de `style`. `onLayout` se emula con `ResizeObserver`: se invoca al montar y al cambiar el tamano.',
      ],
    },
  ],
  examples: [
    {
      id: 'HStackSpace',
      title: 'Espaciado',
      description: '`space` aplica la escala compartida de `gap`.',
      Component: HStackSpace,
    },
    {
      id: 'HStackAlignment',
      title: 'Alineacion',
      description:
        'Barra de titulo con `items-center` y `justify-between` en `className`.',
      Component: HStackAlignment,
    },
    {
      id: 'HStackReversed',
      title: 'Invertido',
      description: '`reversed` invierte el orden visual de los hijos.',
      Component: HStackReversed,
    },
    {
      id: 'HStackWrap',
      title: 'Con wrap',
      description: '`flex-wrap` pasa los elementos a la siguiente linea.',
      Component: HStackWrap,
    },
    {
      id: 'HStackResponsive',
      title: 'Responsivo',
      description:
        '`responsive` apila las tarjetas en ventanas de menos de 640 px.',
      Component: HStackResponsive,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#primitivas-de-disposicion',
};
