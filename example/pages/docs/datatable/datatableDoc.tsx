import { DataTable, type Column } from '@/components/ui/datatable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { DataTableBasic } from './examples/DataTableBasic';
import { DataTableCustomCells } from './examples/DataTableCustomCells';
import { DataTableEmpty } from './examples/DataTableEmpty';
import { DataTablePagination } from './examples/DataTablePagination';
import { DataTableSelection } from './examples/DataTableSelection';

type Product = { id: string; name: string; stock: number };

const products: Product[] = [
  { id: '1', name: 'Cuaderno', stock: 30 },
  { id: '2', name: 'Lapiz', stock: 120 },
  { id: '3', name: 'Carpeta', stock: 18 },
];

const columns: Column<Product>[] = [
  { name: 'Producto', dataKey: 'name' },
  { name: 'Existencias', dataKey: 'stock' },
];

const declarations = [
  'type Product = { id: string; name: string; stock: number };',
  '',
  'const products: Product[] = [',
  "  { id: '1', name: 'Cuaderno', stock: 30 },",
  "  { id: '2', name: 'Lapiz', stock: 120 },",
  "  { id: '3', name: 'Carpeta', stock: 18 },",
  '];',
  '',
  'const columns: Column<Product>[] = [',
  "  { name: 'Producto', dataKey: 'name' },",
  "  { name: 'Existencias', dataKey: 'stock' },",
  '];',
];

function playgroundProps(values: ControlValues) {
  const empty = values.data === '[]';

  return {
    empty,
    stripped: values.stripped === true,
    hoverable: values.hoverable === false ? false : undefined,
  };
}

export const datatableDoc: ComponentDoc = {
  slug: 'datatable',
  folder: 'datatable',
  name: 'DataTable',
  description:
    'Tabla de datos ya preparados por el consumidor: columnas declarativas con renderers por celda, estado vacio, paginacion simple y seleccion controlada de filas. No consulta, filtra, ordena ni pagina en memoria.',
  importStatement:
    "import { DataTable, type Column } from '@/components/ui/datatable';",
  anatomy: [
    '<DataTable',
    '  columns={columns}',
    '  data={rows}',
    '  rowKey="id"',
    '  rowSelection={{ selectedRowKeys, onChange }}',
    '  pagination={{ count, currentPage, perPage, onPaginationChange }}',
    '  empty={<EmptyState description="Sin registros" />}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'data',
        options: ['products', '[]'],
        default: 'products',
      },
      { type: 'boolean', name: 'stripped', default: false },
      { type: 'boolean', name: 'hoverable', default: true },
    ],
    render: (values) => {
      const { empty, stripped, hoverable } = playgroundProps(values);

      return (
        <VStack className="w-full">
          <DataTable
            columns={columns}
            data={empty ? [] : products}
            rowKey="id"
            stripped={stripped}
            hoverable={hoverable}
            empty={<Text className="p-4 text-center">Sin productos</Text>}
          />
        </VStack>
      );
    },
    code: (values) => {
      const { empty, stripped, hoverable } = playgroundProps(values);

      return exampleSource(
        [
          "import { DataTable, type Column } from '@/components/ui/datatable';",
          "import { Text } from '@/components/ui/text';",
        ],
        jsxElement('DataTable', {
          columns: { expression: 'columns' },
          data: { expression: empty ? '[]' : 'products' },
          rowKey: 'id',
          stripped,
          hoverable: hoverable === false ? { expression: 'false' } : undefined,
          empty: {
            expression:
              '<Text className="p-4 text-center">Sin productos</Text>',
          },
        }),
        { preamble: declarations.join('\n') },
      );
    },
  },
  members: [
    {
      name: 'DataTable',
      propsType: 'DataTableProps',
      description:
        'Raiz generica `DataTable<T>`. Envuelve la tabla en un `ScrollView` con scroll horizontal y renderiza todas las filas de `data`, con cabecera sticky y una fila espaciadora despues de cada fila.',
      defaults: { hoverable: 'true' },
      props: {
        columns:
          'Definicion de columnas (`Column<T>[]`). Las columnas con `visible: false` se omiten.',
        data: 'Filas de la pagina actual. Pasar `[]` mientras se carga, nunca `undefined`.',
        className:
          'Clases de la tabla (no del `ScrollView`); se agregan a `w-full`.',
        stripped:
          'Fondo alterno en las filas pares (indice 0, 2, ...). Se llama `stripped`, no `striped`.',
        hoverable:
          'Fondo `bg-background-50` al pasar el puntero sobre la fila.',
        pagination:
          'Muestra los botones de pagina anterior y siguiente bajo la tabla. No recorta `data`: el consumidor carga cada pagina en `onPaginationChange`.',
        onRow:
          'Recibe `(item, index)` y devuelve props que se esparcen en la fila (`<tr>` en web, `View` en nativo). Con `onPress` u `onClick` agrega `cursor-pointer`.',
        empty:
          'Contenido bajo la cabecera cuando `data` esta vacio en la primera pagina. No hay estado vacio por defecto.',
        rowKey:
          'Campo (`"id"`) o funcion `(item) => string | number` que identifica cada fila. Es la key de React y la clave de seleccion; obligatorio con `rowSelection`. Sin el se usan indices.',
        rowSelection:
          'Seleccion controlada: agrega una columna de checkboxes y un checkbox de cabecera para todas las filas de `data`.',
      },
    },
    {
      name: 'Column<T>',
      propsType: 'Column',
      description:
        'Definicion de cada columna de `columns`. El valor de la celda se lee con `item[dataKey]`, sin rutas anidadas.',
      props: {
        name: 'Texto del encabezado.',
        dataKey:
          'Campo de `item` que se muestra y key de la columna; debe ser unico entre columnas.',
        visible: 'Con `false` la columna no se renderiza.',
        cell: 'Renderer `(value, item)` del contenido. Lo que devuelve reemplaza al valor: `null` o `undefined` dejan la celda vacia.',
        header:
          'Renderer `(column)` del encabezado; un retorno nullish vuelve a `name`.',
        onCell:
          'Devuelve props de la celda (`<td>` en web, `Text` en nativo), por ejemplo `className` para ancho o alineacion. Su `className` reemplaza el `w-32` nativo.',
        onHeader:
          'Devuelve props de la celda de encabezado; su `className` se combina con la clase base. Si no devuelve `className`, la celda conserva solo la clase base.',
      },
    },
    {
      name: 'pagination',
      propsType: 'SimplePaginationLinksProps',
      description:
        'Objeto de la prop `pagination`. Solo pagina hacia adelante o atras; no conoce el total de registros.',
      props: {
        count:
          'Numero de filas de la pagina actual (normalmente `data.length`), no el total del servidor.',
        currentPage: 'Pagina actual, base 1.',
        perPage:
          'Tamano de pagina. Siguiente se habilita cuando `count >= perPage`.',
        perPageOptions:
          'Tamanos de pagina del select de la izquierda. Sin ellos no hay select; si `perPage` no esta entre ellos, se agrega.',
        perPageLabel:
          'Texto despues del select, como `Items por pagina`. Sin el no se dibuja ninguno.',
        perPagePlaceholder:
          'Placeholder y nombre accesible del select. Por omision, el texto `rowsPerPage` (`Per page`).',
        onPaginationChange:
          'Recibe `{ page, perPage }` al pulsar anterior o siguiente, o al elegir otro tamano (con `page: 1`); nunca envia `sortBy` ni `sortDirection`.',
      },
    },
    {
      name: 'rowSelection',
      propsType: 'RowSelection',
      description:
        'Objeto de la prop `rowSelection`. La tabla no guarda seleccion interna: el consumidor actualiza `selectedRowKeys` en `onChange`.',
      defaults: { disabled: 'false' },
      props: {
        selectedRowKeys:
          'Claves seleccionadas; pueden incluir claves de otras paginas.',
        onChange:
          'Recibe `{ selectedRowKeys, selectedRows }`. `selectedRows` solo contiene objetos del `data` actual.',
        disabled:
          'Deshabilita todos los checkboxes, por ejemplo mientras se carga otra pagina.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div> (ScrollView) > <table> con <thead>, <tbody>, <tr>, <th> y <td>',
    },
    {
      platform: 'Android / iOS',
      output:
        '<ScrollView> > Table, THead, TBody y TR de @expo/html-elements (View); celdas <Text> o <View> si tienen header o checkbox',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Los checkboxes se llaman `Seleccionar todas las filas` y `Seleccionar fila N` (N empieza en 1 por pagina).',
        'Los botones de paginacion solo tienen icono y se anuncian con nombre accesible de pagina anterior y siguiente.',
        'En web la salida es una `<table>` nativa con encabezados `<th>`; en nativo no hay semantica de tabla.',
        'Un `onRow` con `onClick` no hace la fila enfocable con teclado; agrega una accion explicita (boton o enlace) en una celda.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'El vacio solo aparece si `currentPage === 1` y `data` esta vacio; en paginas posteriores vacias se conservan los botones de paginacion y no se muestra `empty`.',
        'La etiqueta de paginacion muestra `inicio-fin de currentPage * perPage`: el ultimo numero no es el total real.',
        'Siguiente se habilita con `count >= perPage`, asi que si el total es multiplo exacto se ofrece una pagina vacia.',
        'El checkbox de cabecera selecciona solo las filas de `data` y reemplaza las claves previas; desmarcarlo limpia toda la seleccion.',
        '`rowSelection` sin `rowKey`, o un `rowKey` que no produce string o number, lanza un `TypeError`.',
        'Las props de `onRow` se esparcen sin traducir eventos: en web usa `onClick`; `onPress` no se convierte en click. La seleccion no dispara el click de la fila.',
        'Carga y error se componen fuera de la tabla, por ejemplo con `ListLayout` o `Loading`.',
      ],
    },
    {
      title: 'Plataformas',
      items: [
        'En nativo cada celda parte de `w-32` y la celda es un `Text`: el contenido de `cell` queda dentro de ese texto. Verifica anchos y scroll horizontal.',
        'Los props de `onCell` y `onRow` llegan a elementos distintos por plataforma (`<td>`/`<tr>` en web, `Text`/`View` en nativo); usa props validas en ambas.',
      ],
    },
  ],
  examples: [
    {
      id: 'DataTableBasic',
      title: 'Columnas basicas',
      description:
        'Cada columna lee su valor con `dataKey`; `stripped` alterna el fondo de las filas.',
      Component: DataTableBasic,
    },
    {
      id: 'DataTableCustomCells',
      title: 'Celdas personalizadas',
      description:
        '`cell` renderiza contenido propio y `onHeader`/`onCell` agregan clases a la columna.',
      Component: DataTableCustomCells,
    },
    {
      id: 'DataTableEmpty',
      title: 'Estado vacio',
      description:
        '`empty` se muestra cuando la primera pagina no tiene filas.',
      Component: DataTableEmpty,
    },
    {
      id: 'DataTableSelection',
      title: 'Seleccion de filas',
      description:
        '`rowKey` y `rowSelection` controlados desde el estado del consumidor.',
      Component: DataTableSelection,
    },
    {
      id: 'DataTablePagination',
      title: 'Paginacion',
      description:
        'El consumidor recorta o carga cada pagina en `onPaginationChange`; `perPageOptions` agrega el select del tamano.',
      Component: DataTablePagination,
    },
  ],
  guide: 'components/ui/docs/datos-y-archivos.md#datatable',
};
