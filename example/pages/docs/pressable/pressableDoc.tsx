import type { ComponentDoc } from '../types';
import { PressableCard } from './examples/PressableCard';
import { PressableDisabled } from './examples/PressableDisabled';
import { PressableSelectable } from './examples/PressableSelectable';
import { PressableStates } from './examples/PressableStates';

export const pressableDoc: ComponentDoc = {
  slug: 'pressable',
  folder: 'pressable',
  name: 'Pressable',
  description:
    'Superficie interactiva sin apariencia propia para tarjetas, filas u opciones que no tienen la forma de un `Button`. Expone las props del `Pressable` de React Native y agrega anillo de foco visible y opacidad al deshabilitarse.',
  importStatement: "import { Pressable } from '@/components/ui/pressable';",
  anatomy: ['<Pressable>', '  <Text />', '</Pressable>'].join('\n'),
  members: [
    {
      name: 'Pressable',
      propsType: 'PressableProps',
      description:
        'Primitiva de Gluestack sobre el `Pressable` de React Native. Todas sus props son las de React Native (`onPress`, `disabled`, `accessibilityRole`, `accessibilityState`, `className`...); el wrapper no declara props propias.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div tabindex="0" /> (con accessibilityRole="button": <button />)',
    },
    { platform: 'Android / iOS', output: '<Pressable />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No asigna rol: declara `accessibilityRole` (`button`, `link`, `radio`...) y, si el contenido no lo describe, `accessibilityLabel`.',
        'Usa `accessibilityState` para anunciar seleccion (`selected`, `checked`) o expansion.',
        'Teclado (web): es enfocable con `Tab` y muestra un anillo con foco visible.',
        'Con `disabled` no recibe foco ni ejecuta `onPress`, y se atenua con `opacity-40`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Expone sus estados como atributos `data-hover`, `data-active`, `data-focus`, `data-focus-visible` y `data-disabled`, utilizables con clases `data-[hover=true]:...`.',
        'No agrega spinner, texto, confirmacion ni navegacion: envuelve el texto en `Text` y resuelve la accion en `onPress`.',
        'Para acciones con aspecto de boton usa `Button`; para navegar usa `Link` o el router desde `onPress`.',
      ],
    },
  ],
  examples: [
    {
      id: 'PressableCard',
      title: 'Tarjeta pulsable',
      description:
        'Toda la tarjeta es la accion; `accessibilityLabel` resume su contenido.',
      Component: PressableCard,
    },
    {
      id: 'PressableStates',
      title: 'Estados visuales',
      description:
        'Clases `data-[hover=true]` y `data-[active=true]` reaccionan al cursor y a la pulsacion.',
      Component: PressableStates,
    },
    {
      id: 'PressableDisabled',
      title: 'Deshabilitado',
      description: '`disabled` bloquea `onPress` y atenua la superficie.',
      Component: PressableDisabled,
    },
    {
      id: 'PressableSelectable',
      title: 'Opciones seleccionables',
      description:
        'Rol `radio` y `accessibilityState` anuncian la opcion elegida.',
      Component: PressableSelectable,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#pressable',
};
