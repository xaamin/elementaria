import { Divider } from '@/components/ui/divider';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { DividerHorizontal } from './examples/DividerHorizontal';
import { DividerList } from './examples/DividerList';
import { DividerVertical } from './examples/DividerVertical';

function isVertical(values: ControlValues) {
  return values.orientation === 'vertical';
}

function dividerSnippet(values: ControlValues) {
  return jsxElement('Divider', {
    orientation: isVertical(values) ? 'vertical' : undefined,
  });
}

export const dividerDoc: ComponentDoc = {
  slug: 'divider',
  folder: 'divider',
  name: 'Divider',
  description:
    'Linea de un pixel que separa contenido horizontal o verticalmente. Usa el token `border` del tema, por lo que se adapta al modo claro y oscuro.',
  importStatement: "import { Divider } from '@/components/ui/divider';",
  anatomy: '<Divider />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'orientation',
        options: ['horizontal', 'vertical'],
        default: 'horizontal',
      },
    ],
    render: (values) => {
      if (isVertical(values)) {
        return (
          <HStack className="h-6 items-center gap-3">
            <Text>Izquierda</Text>
            <Divider orientation="vertical" />
            <Text>Derecha</Text>
          </HStack>
        );
      }

      return (
        <VStack className="w-64 gap-3">
          <Text>Arriba</Text>
          <Divider />
          <Text>Abajo</Text>
        </VStack>
      );
    },
    code: (values) => {
      if (isVertical(values)) {
        return exampleSource(
          [
            "import { Divider } from '@/components/ui/divider';",
            "import { HStack } from '@/components/ui/hstack';",
            "import { Text } from '@/components/ui/text';",
          ],
          jsxElement(
            'HStack',
            { className: 'h-6 items-center gap-3' },
            [
              '<Text>Izquierda</Text>',
              dividerSnippet(values),
              '<Text>Derecha</Text>',
            ].join('\n'),
          ),
        );
      }

      return exampleSource(
        [
          "import { Divider } from '@/components/ui/divider';",
          "import { Text } from '@/components/ui/text';",
          "import { VStack } from '@/components/ui/vstack';",
        ],
        jsxElement(
          'VStack',
          { className: 'w-64 gap-3' },
          [
            '<Text>Arriba</Text>',
            dividerSnippet(values),
            '<Text>Abajo</Text>',
          ].join('\n'),
        ),
      );
    },
  },
  members: [
    {
      name: 'Divider',
      propsType: 'DividerProps',
      description:
        'Separador de la plantilla de Gluestack sobre `View` de React Native. Acepta las props de `View` y `className`.',
      defaults: { orientation: "'horizontal'" },
      props: {
        orientation:
          'Direccion de la linea: `horizontal` (`h-px w-full`) o `vertical` (`w-px h-full`). Otro valor no aplica alto y la linea no se ve.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div role="separator" aria-orientation="horizontal" />',
    },
    { platform: 'Android / iOS', output: '<View />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'En web se anuncia con rol `separator` y `aria-orientation` igual a `orientation`.',
        'En Android e iOS no expone rol: es un elemento visual.',
        'No renderiza texto; si la separacion tiene significado, acompanala de un encabezado.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'La linea horizontal usa `w-full`: ocupa el ancho disponible en una columna, tambien con `items-center`, y en una fila. En una fila con otros hijos limita su ancho con `className`, por ejemplo `flex-1` o `w-8`; un `w-*` propio prevalece.',
        'La vertical usa `h-full`: el padre necesita una altura definida, por ejemplo `h-6`.',
        'El color base es `bg-border`; `className` se combina con la base y puede cambiar color, grosor o margenes.',
      ],
    },
  ],
  examples: [
    {
      id: 'DividerHorizontal',
      title: 'Horizontal',
      description: 'Separa bloques apilados en una columna.',
      Component: DividerHorizontal,
    },
    {
      id: 'DividerVertical',
      title: 'Vertical',
      description:
        '`orientation="vertical"` dentro de una fila con altura definida.',
      Component: DividerVertical,
    },
    {
      id: 'DividerList',
      title: 'Lista',
      description: 'Separadores entre las filas de un resumen.',
      Component: DividerList,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#divider',
};
