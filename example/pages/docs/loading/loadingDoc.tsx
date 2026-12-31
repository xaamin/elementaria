import type { ComponentDoc } from '../types';
import { LoadingFullScreen } from './examples/LoadingFullScreen';
import { LoadingRelative } from './examples/LoadingRelative';
import { LoadingWhileFetching } from './examples/LoadingWhileFetching';

export const loadingDoc: ComponentDoc = {
  slug: 'loading',
  folder: 'loading',
  name: 'Loading',
  description:
    'Indicador de operacion en curso con un `Spinner` grande. Por defecto se monta en un portal y se centra sobre la pantalla; con `mode="relative"` queda dentro del flujo del contenedor.',
  importStatement: "import { Loading } from '@/components/ui/loading';",
  anatomy: '{busy && <Loading mode="relative" />}',
  members: [
    {
      name: 'Loading',
      propsType: 'LoadingProps',
      description:
        'Unica prop: `mode`. No recibe `className`, mensaje, `isLoading` ni callbacks; se muestra mientras esta montado.',
      props: {
        mode: '`fixed`: `Portal` abierto con una capa absoluta que ocupa todo el alto y ancho, `zIndex` 999 y el spinner centrado. `relative`: `HStack` con el spinner y `p-8` en el lugar donde se renderiza.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        'fixed: portal de Gluestack con <div> absoluto; relative: <div>. Ambos con <div role="progressbar" aria-label="loading" />',
    },
    {
      platform: 'Android / iOS',
      output:
        'fixed: portal de Gluestack con <View> absoluto; relative: <View>. Ambos con <ActivityIndicator size="large" />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El spinner interno se anuncia como barra de progreso con el nombre `loading`; `Loading` no permite cambiarlo. Si necesitas un nombre en espanol, usa `Spinner` con `aria-label`.',
        'Acompana las cargas largas con texto visible que explique que se esta esperando.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Controla el montaje desde el consumidor: `{busy && <Loading />}`. No hay timeout ni callback de finalizacion.',
        'El modo `fixed` no agrega fondo ni bloquea la interaccion: la pantalla sigue respondiendo. Deshabilita los controles (por ejemplo con `indeterminate` en `Button`) para evitar envios duplicados.',
        'El modo `fixed` se monta con `Portal` y requiere el proveedor de overlays de `UIThemeProvider`, presente en la raiz de la aplicacion.',
      ],
    },
  ],
  examples: [
    {
      id: 'LoadingRelative',
      title: 'Dentro del flujo',
      description: '`mode="relative"` ocupa su lugar en el contenedor.',
      Component: LoadingRelative,
    },
    {
      id: 'LoadingWhileFetching',
      title: 'Mientras se cargan datos',
      description:
        'Se monta solo durante la peticion y se reemplaza por el resultado.',
      Component: LoadingWhileFetching,
    },
    {
      id: 'LoadingFullScreen',
      title: 'Pantalla completa',
      description:
        'El modo por defecto se centra sobre toda la pantalla durante 2 segundos; no bloquea la interaccion.',
      Component: LoadingFullScreen,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#loading-y-spinner',
};
