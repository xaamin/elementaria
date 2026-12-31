import { Box } from '@/components/ui/box';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ScrollViewContent } from './examples/ScrollViewContent';
import { ScrollViewHorizontal } from './examples/ScrollViewHorizontal';
import { ScrollViewVertical } from './examples/ScrollViewVertical';

const items = ['Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis'];

const scrollClassName = 'h-40 w-72 rounded-lg border border-outline-200';

function playgroundProps(values: ControlValues) {
  const horizontal = values.horizontal === true;
  const hideIndicator = values.showsScrollIndicator === false;

  return {
    horizontal,
    showsHorizontalScrollIndicator:
      horizontal && hideIndicator ? { expression: 'false' } : undefined,
    showsVerticalScrollIndicator:
      !horizontal && hideIndicator ? { expression: 'false' } : undefined,
  };
}

const itemsSnippet = [
  '{items.map((item) => (',
  '  <Box',
  '    key={item}',
  '    className="m-1 w-28 rounded-md bg-primary-100 p-4"',
  '  >',
  '    <Text>{item}</Text>',
  '  </Box>',
  '))}',
].join('\n');

export const scrollViewDoc: ComponentDoc = {
  slug: 'scroll-view',
  folder: 'scroll-view',
  name: 'ScrollView',
  description:
    'Reexport directo de `ScrollView` de React Native para contenido desplazable en un area acotada. No agrega estilos, carga ni paginacion.',
  importStatement: "import { ScrollView } from '@/components/ui/scroll-view';",
  anatomy: '<ScrollView />',
  playground: {
    controls: [
      { type: 'boolean', name: 'horizontal', default: false },
      { type: 'boolean', name: 'showsScrollIndicator', default: true },
    ],
    render: (values) => {
      const showIndicator = values.showsScrollIndicator === true;

      return (
        <ScrollView
          horizontal={values.horizontal === true}
          showsHorizontalScrollIndicator={showIndicator}
          showsVerticalScrollIndicator={showIndicator}
          className={scrollClassName}
        >
          {items.map((item) => (
            <Box
              key={item}
              className="m-1 w-28 rounded-md bg-primary-100 p-4"
            >
              <Text>{item}</Text>
            </Box>
          ))}
        </ScrollView>
      );
    },
    code: (values) =>
      exampleSource(
        [
          "import { Box } from '@/components/ui/box';",
          "import { ScrollView } from '@/components/ui/scroll-view';",
          "import { Text } from '@/components/ui/text';",
        ],
        jsxElement(
          'ScrollView',
          { ...playgroundProps(values), className: scrollClassName },
          itemsSnippet,
        ),
        {
          preamble: `const items = [${items.map((item) => `'${item}'`).join(', ')}];`,
        },
      ),
  },
  members: [
    {
      name: 'ScrollView',
      propsType: 'ScrollViewProps',
      description:
        'El `ScrollView` de React Native sin capa adicional. Todas sus props provienen de React Native; `className` se aplica al viewport.',
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div><div /></div>' },
    { platform: 'Android / iOS', output: '<ScrollView />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No agrega rol ni nombre accesible; los elementos internos conservan los suyos.',
        'Si el contenido desplazable incluye controles, verifica que siga siendo alcanzable con teclado en web y con lectores de pantalla en nativo.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Necesita una altura acotada (`h-48`, `flex-1` dentro de un padre con altura, etc.) para que el scroll vertical funcione.',
        '`className` y `style` afectan al viewport; usa `contentContainerStyle` para el padding y el `gap` del contenido.',
        'Renderiza todos sus hijos: para listas largas usa `FlatList`, que virtualiza.',
        'En horizontal, el viewport puede crecer en alto dentro de una columna flex; `grow-0` o una altura fija lo evitan.',
      ],
    },
    {
      title: 'Plataformas',
      items: [
        'Web usa el `ScrollView` de react-native-web: un `div` con overflow que contiene el `div` del contenido.',
        'Android e iOS usan el componente nativo de scroll con rebote, inercia y teclado segun la plataforma.',
      ],
    },
  ],
  examples: [
    {
      id: 'ScrollViewVertical',
      title: 'Vertical',
      description: 'Lista con altura acotada que se desplaza verticalmente.',
      Component: ScrollViewVertical,
    },
    {
      id: 'ScrollViewHorizontal',
      title: 'Horizontal',
      description:
        '`horizontal` desplaza una fila; `showsHorizontalScrollIndicator` oculta la barra.',
      Component: ScrollViewHorizontal,
    },
    {
      id: 'ScrollViewContent',
      title: 'Contenido con padding',
      description:
        '`contentContainerStyle` agrega padding y separacion al contenido.',
      Component: ScrollViewContent,
    },
  ],
  guide:
    'components/ui/docs/layout-y-contenido.md#scrollview-flatlist-y-safeareaview',
};
