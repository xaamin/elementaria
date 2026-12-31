import { Center } from '@/components/ui/center';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { VStackAlignment } from './examples/VStackAlignment';
import { VStackReversed } from './examples/VStackReversed';
import { VStackSections } from './examples/VStackSections';
import { VStackSpace } from './examples/VStackSpace';

const items = ['1', '2', '3'];

function playgroundProps(values: ControlValues) {
  return {
    space: String(values.space),
    reversed: values.reversed === true,
  };
}

const itemSnippet = (item: string) =>
  jsxElement(
    'Center',
    { className: 'h-12 w-12 rounded-md bg-primary-100' },
    `<Text>${item}</Text>`,
  );

export const vstackDoc: ComponentDoc = {
  slug: 'vstack',
  folder: 'vstack',
  name: 'VStack',
  description:
    'Columna flex para apilar elementos verticalmente. `space` aplica la escala de separacion compartida con `HStack`.',
  importStatement: "import { VStack } from '@/components/ui/vstack';",
  anatomy: '<VStack />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'space',
        options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'reversed', default: false },
    ],
    render: (values) => (
      <VStack {...playgroundProps(values)}>
        {items.map((item) => (
          <Center
            key={item}
            className="h-12 w-12 rounded-md bg-primary-100"
          >
            <Text>{item}</Text>
          </Center>
        ))}
      </VStack>
    ),
    code: (values) =>
      exampleSource(
        [
          "import { Center } from '@/components/ui/center';",
          "import { Text } from '@/components/ui/text';",
          "import { VStack } from '@/components/ui/vstack';",
        ],
        jsxElement(
          'VStack',
          playgroundProps(values),
          items.map(itemSnippet).join('\n'),
        ),
      ),
  },
  members: [
    {
      name: 'VStack',
      propsType: 'VStackProps',
      description:
        'Columna de la plantilla de Gluestack (`flex-col`). Acepta las props de `View` de React Native; en web las traduce a atributos DOM. Reenvia `ref` al elemento raiz.',
      props: {
        space:
          'Separacion entre hijos: xs `gap-1`, sm `gap-2`, md `gap-3`, lg `gap-4`, xl `gap-5`, 2xl `gap-6`, 3xl `gap-7`, 4xl `gap-8`. Sin valor por defecto; otros valores no aplican clase.',
        reversed: 'Invierte el orden visual con `flex-col-reverse`.',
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
        '`reversed` cambia el orden visual, no el orden de lectura ni el de tabulacion.',
        'El texto debe ir dentro de `Text`; `VStack` no envuelve texto libre.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Por defecto los hijos ocupan todo el ancho (`items-stretch`); usa `items-center` o `items-start` en `className` para alinearlos.',
        'Los hijos que fijan su propia alineacion la conservan: `Button` agrega `self-start`, por lo que en una columna centrada necesita `className="self-center"`.',
        'No agrega scroll: si el contenido puede exceder la altura, envuelvelo en `ScrollView`.',
        'En web descarta props sin equivalente DOM (`hitSlop`...) y aplana los arreglos de `style`. `onLayout` se emula con `ResizeObserver`: se invoca al montar y al cambiar el tamano.',
      ],
    },
  ],
  examples: [
    {
      id: 'VStackSpace',
      title: 'Espaciado',
      description: '`space` aplica la escala compartida de `gap`.',
      Component: VStackSpace,
    },
    {
      id: 'VStackAlignment',
      title: 'Alineacion',
      description: '`items-center` centra los hijos en el eje horizontal.',
      Component: VStackAlignment,
    },
    {
      id: 'VStackReversed',
      title: 'Invertido',
      description: '`reversed` invierte el orden visual de los hijos.',
      Component: VStackReversed,
    },
    {
      id: 'VStackSections',
      title: 'Secciones anidadas',
      description:
        'Columnas anidadas con distinto `space` separan grupos y elementos.',
      Component: VStackSections,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#primitivas-de-disposicion',
};
