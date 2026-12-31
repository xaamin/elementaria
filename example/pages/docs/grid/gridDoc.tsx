import { Box } from '@/components/ui/box';
import { Col, Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { GridColumns } from './examples/GridColumns';
import { GridForm } from './examples/GridForm';
import { GridGap } from './examples/GridGap';
import { GridResponsive } from './examples/GridResponsive';
import { GridRows } from './examples/GridRows';

const items = ['1', '2', '3', '4'];

function gapOf(values: ControlValues) {
  return Number(values.gap);
}

function spanOf(values: ControlValues) {
  return Number(values.md);
}

const colSnippet = (values: ControlValues) => (item: string) =>
  jsxElement(
    'Col',
    { md: { expression: String(spanOf(values)) } },
    jsxElement(
      'Box',
      { className: 'rounded-md bg-primary-100 p-3' },
      `<Text>${item}</Text>`,
    ),
  );

const measurementProps =
  'Solo nativo: valor en px del espacio aplicado con clases, para descontarlo del ancho medido. No agrega espacio; en web se reenvia al `div` sin efecto.';

const sharedProps = {
  children: 'Columnas (`Col`) u otros elementos de la malla.',
  className:
    'Clases de la malla. Se combinan con la clase `gap-${gap}` calculada; un `gap-*` propio prevalece sobre `gap` y tambien se usa en nativo para calcular el ancho de las columnas.',
  rowGap: 'Sin efecto en ambas plataformas; usa `gap-y-*` en `className`.',
  columnGap:
    'Solo nativo: separacion en px usada para calcular el ancho de las columnas en lugar de `gap`. No aplica espacio visual.',
  flexDirection:
    'Solo nativo: con `column` o `column-reverse` las columnas no calculan su ancho. No cambia la direccion de la malla.',
  padding: measurementProps,
  paddingLeft: measurementProps,
  paddingRight: measurementProps,
  paddingStart: measurementProps,
  paddingEnd: measurementProps,
  borderWidth: measurementProps,
  borderLeftWidth: measurementProps,
  borderRightWidth: measurementProps,
  _extra:
    'Clases de columnas de la malla (`{ className: "grid-cols-12" }`). Reemplazarlo cambia el numero de columnas; los spans de `Col` siguen siendo de 1 a 12.',
};

const spanDescription = (breakpoint: string) =>
  `Columnas a partir del breakpoint \`${breakpoint}\`: numero o texto numerico de 1 a 12, \`true\` para 12 o una clase literal. Sin valor hereda el span del breakpoint menor.`;

export const gridDoc: ComponentDoc = {
  slug: 'grid',
  folder: 'grid',
  name: 'Grid',
  description:
    'Malla de 12 columnas para formularios y paneles. `Col` define cuantas columnas ocupa cada elemento por breakpoint y `gap` la separacion entre ellas.',
  importStatement: "import { Col, Grid, Row } from '@/components/ui/grid';",
  anatomy: [
    '<Grid>',
    '  <Grid.Row>',
    '    <Grid.Col />',
    '  </Grid.Row>',
    '</Grid>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'gap',
        options: ['1', '2', '3', '4'],
        default: '2',
      },
      {
        type: 'select',
        name: 'md',
        options: ['3', '4', '6', '12'],
        default: '6',
      },
    ],
    render: (values) => (
      <Grid gap={gapOf(values)}>
        {items.map((item) => (
          <Col
            key={item}
            md={spanOf(values)}
          >
            <Box className="rounded-md bg-primary-100 p-3">
              <Text>{item}</Text>
            </Box>
          </Col>
        ))}
      </Grid>
    ),
    code: (values) =>
      exampleSource(
        [
          "import { Box } from '@/components/ui/box';",
          "import { Col, Grid } from '@/components/ui/grid';",
          "import { Text } from '@/components/ui/text';",
        ],
        jsxElement(
          'Grid',
          {
            gap:
              gapOf(values) === 2
                ? undefined
                : { expression: String(gapOf(values)) },
          },
          items.map(colSnippet(values)).join('\n'),
        ),
      ),
  },
  members: [
    {
      name: 'Grid',
      propsType: 'GridProps',
      description:
        'Raiz de la malla de 12 columnas. En web es CSS Grid; en nativo mide su ancho y calcula el de cada `Col`. Reenvia `ref` a la raiz.',
      defaults: { gap: '2' },
      props: {
        gap: 'Separacion entre columnas y filas; genera la clase `gap-${gap}`. En nativo tambien se usa para calcular el ancho de las columnas.',
        ...sharedProps,
      },
    },
    {
      name: 'Grid.Row',
      propsType: 'RowProps',
      description:
        'Fila que ocupa las 12 columnas y contiene su propia malla. Tambien se exporta como `Row` y puede usarse sin un `Grid` padre.',
      props: {
        gap: 'Separacion de la malla interior y padding inferior de la fila (`pb-${gap}`).',
        ...sharedProps,
        className:
          'Clases de la malla interior, no del contenedor externo. Se combinan con la clase `gap-*` calculada; un `gap-*` propio prevalece.',
      },
    },
    {
      name: 'Grid.Col',
      propsType: 'ColProps',
      description:
        'Elemento de la malla. Traduce los spans por breakpoint a clases `col-span-*`. Tambien se exporta como `Col`. Solo consume hijos, clases y spans: no reenvia otras props.',
      defaults: { xs: '12' },
      props: {
        children: 'Contenido de la columna.',
        className: 'Clases del elemento; se combinan con las de los spans.',
        xs: 'Columnas en todos los tamanos (sin prefijo): numero o texto numerico de 1 a 12, `true` para 12 o una clase literal. Sin valor ocupa 12.',
        sm: spanDescription('sm'),
        md: spanDescription('md'),
        lg: spanDescription('lg'),
        xl: spanDescription('xl'),
        xl2: spanDescription('2xl'),
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div class="grid grid-cols-12"><div class="col-span-*" /></div>',
    },
    {
      platform: 'Android / iOS',
      output: '<View><View style={{ width }} /></View>',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La malla no tiene rol ni nombre accesible; el orden de lectura y de tabulacion es el del codigo, no el visual.',
        'Los campos dentro de las columnas conservan su propia etiqueta (`label`).',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Una `Col` sin spans ocupa las 12 columnas. `0` o `false` no ocultan la columna: en `xs` vuelven a 12 y en otros breakpoints heredan el span menor.',
        'Spans fuera de 1 a 12 registran un error en consola y no aplican el span.',
        '`className` en `Grid` o `Row` se combina con la clase de `gap`: conserva la separacion de `gap` y un `gap-*` propio la sustituye, tanto en web como en el calculo de anchos de nativo.',
        'En nativo el contenido aparece despues de medir el ancho de la malla; no pases `onLayout` a `Grid` o `Row` porque reemplaza esa medicion y las columnas no se muestran.',
        'Las clases se construyen en tiempo de ejecucion (`gap-${gap}`, `md:col-span-${n}`): Tailwind solo genera las que aparecen literalmente en el codigo, asi que verifica que existan al usar valores nuevos.',
      ],
    },
    {
      title: 'Plataformas',
      items: [
        'Web usa CSS Grid y breakpoints de Tailwind segun el ancho de la ventana.',
        'Nativo usa una fila con wrap y calcula el ancho de cada columna con el ancho medido, el `gap` y el breakpoint de la ventana. No supongas paridad exacta entre ambas.',
      ],
    },
  ],
  examples: [
    {
      id: 'GridColumns',
      title: 'Columnas',
      description: '`xs` fija el span en todos los tamanos de pantalla.',
      Component: GridColumns,
    },
    {
      id: 'GridResponsive',
      title: 'Responsivo',
      description: 'Una columna en movil, dos desde `sm` y cuatro desde `lg`.',
      Component: GridResponsive,
    },
    {
      id: 'GridGap',
      title: 'Separacion',
      description: '`gap` controla el espacio entre columnas y filas.',
      Component: GridGap,
    },
    {
      id: 'GridRows',
      title: 'Filas',
      description: '`Grid.Row` agrupa columnas en filas completas.',
      Component: GridRows,
    },
    {
      id: 'GridForm',
      title: 'Formulario',
      description:
        '`Row` y `Col` distribuyen los campos en dos columnas desde `md`.',
      Component: GridForm,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#grid-row-y-col',
};
