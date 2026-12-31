import type { ComponentDoc } from '../types';
import { AutocompleteBasic } from './examples/AutocompleteBasic';
import { AutocompleteClearOnSelect } from './examples/AutocompleteClearOnSelect';
import { AutocompletePaginated } from './examples/AutocompletePaginated';
import { AutocompleteSearchOnEmpty } from './examples/AutocompleteSearchOnEmpty';

export const autocompleteDoc: ComponentDoc = {
  slug: 'autocomplete',
  folder: 'autocomplete',
  name: 'Autocomplete',
  description:
    'Campo de busqueda asincrona con lista de resultados, paginacion incremental y navegacion con teclado. El consumidor resuelve la consulta en `onSearch` y recibe el elemento elegido en `onSelect`; el componente no conoce endpoints.',
  importStatement:
    "import { Autocomplete } from '@/components/ui/autocomplete';",
  anatomy: [
    '<Autocomplete<Item>',
    '  onSearch={(keyword, page) => ...}',
    '  onSelect={(item) => ...}',
    '  renderItem={({ item }) => ...}',
    '/>',
  ].join('\n'),
  members: [
    {
      name: 'Autocomplete',
      propsType: 'AutocompleteInputProps',
      description:
        'Componente generico sobre el tipo de elemento (`Autocomplete<Item>`). Mezcla las props de `TextInput`, que llegan al `Input` interno (`placeholder`, `value`, `defaultValue`, `onChangeText`, `onFocus`, `onBlur`, `onKeyPress`...), con las de `FlatList` (`renderItem`, `keyExtractor`, `onEndReached`, `onEndReachedThreshold`, `keyboardShouldPersistTaps`). `AutocompleteProps` es un alias del mismo tipo.',
      props: {
        onSearch:
          'Obligatoria. Recibe el texto y la pagina (desde 1). Devuelve `Promise<Item[]>` sin paginacion o `Promise<{ data, hasMore }>` (`AutocompleteSearchResult<Item>`) para cargar mas paginas al llegar al final.',
        onSelect:
          'Obligatoria. Recibe el elemento elegido con clic, toque o `Enter` y cierra los resultados. No cambia el texto del campo.',
        searchOnEmpty:
          'Consulta tambien el texto vacio al enfocar el campo, para mostrar la primera pagina sin escribir. Nunca abre al montar.',
        hideResults:
          'Oculta el panel y desactiva la navegacion con teclado, sin cancelar la busqueda.',
        onShowResults:
          'Notifica la visibilidad del panel (tambien durante carga, vacio y error); util para elevar el `zIndex` del contenedor.',
        renderTextInput:
          'Reemplaza el `Input` por defecto. Recibe texto, handlers y `ref` enlazados que deben reenviarse al campo.',
        renderResultList:
          'Componente con las props de `FlatList` que reemplaza a la lista; debe reenviar el `ref` para desplazar la opcion activa.',
        listProps:
          'Props adicionales de la `FlatList` (cabeceras, separadores, estilos). El componente conserva `data`, `renderItem`, `ref` y los handlers de paginacion.',
        containerStyle:
          'Estilo del contenedor exterior (`position: relative`).',
        inputContainerStyle: 'Estilo del contenedor del campo.',
        listContainerStyle:
          'Estilo del panel absoluto de resultados (altura maxima 450 por defecto).',
        ref: 'Referencia al campo de texto (`InputRef`).',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<input /> + panel <div> absoluto con una opcion <button> por resultado',
    },
    {
      platform: 'Android / iOS',
      output: '<TextInput /> + <FlatList /> con <Pressable /> por resultado',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Cada resultado es un boton; la opcion activa con teclado se marca con `accessibilityState.selected`.',
        'Teclado (web): flechas arriba/abajo mueven la opcion activa sin circular, `Enter` la selecciona y `Escape` cierra los resultados.',
        'La carga se anuncia como "Cargando resultados" y el error con rol `alert` y un boton **Reintentar**.',
        'Declara `accessibilityLabel` o usa `renderTextInput` con un `Input` con `label`: el campo por defecto no tiene etiqueta visible.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Cada cambio de texto no vacio consulta la primera pagina; no hay debounce, minimo de caracteres ni cancelacion de la peticion de red. Las respuestas obsoletas se ignoran.',
        'Con `{ data, hasMore }` llegar al final de la lista agrega la siguiente pagina; un arreglo, `hasMore: false` o una pagina vacia detienen la paginacion.',
        'Si `onSearch` rechaza, conserva las paginas cargadas y ofrece Reintentar. No conviertas errores en listas vacias.',
        'Perder el foco cierra el panel, salvo que el foco pase a una opcion (web) o la ventana completa pierda el foco.',
        "Cambiar `value` desde fuera tambien dispara una busqueda y abre el panel si el texto no esta vacio; para limpiar tras seleccionar, asigna `''`.",
        'Sin `renderItem` muestra `String(item)`; sin `keyExtractor` usa el indice. El placeholder por defecto es `search` de `useElementariaLang` ("Search").',
        'El panel es absoluto bajo el campo. En web los contenedores posteriores pueden taparlo: eleva el `zIndex` del ancestro mientras `onShowResults` sea `true` y deja espacio o evita `overflow: hidden`.',
      ],
    },
  ],
  examples: [
    {
      id: 'AutocompleteBasic',
      title: 'Basico',
      description:
        '`onSearch` filtra una lista local; `renderItem` y `keyExtractor` describen cada resultado.',
      Component: AutocompleteBasic,
    },
    {
      id: 'AutocompletePaginated',
      title: 'Paginacion',
      description:
        'Devolver `{ data, hasMore }` carga la siguiente pagina al desplazar hasta el final.',
      Component: AutocompletePaginated,
    },
    {
      id: 'AutocompleteSearchOnEmpty',
      title: 'Resultados al enfocar',
      description:
        '`searchOnEmpty` muestra la primera pagina al enfocar el campo vacio.',
      Component: AutocompleteSearchOnEmpty,
    },
    {
      id: 'AutocompleteClearOnSelect',
      title: 'Limpiar al seleccionar',
      description:
        "Con `value` controlado, asignar `''` en `onSelect` limpia el campo y cierra el panel.",
      Component: AutocompleteClearOnSelect,
    },
  ],
  guide: 'components/ui/docs/datos-y-archivos.md#autocomplete',
};
