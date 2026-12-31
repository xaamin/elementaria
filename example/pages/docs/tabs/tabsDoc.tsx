import type { ComponentDoc } from '../types';
import { TabsBasic } from './examples/TabsBasic';
import { TabsKeepState } from './examples/TabsKeepState';
import { TabsWithIcons } from './examples/TabsWithIcons';

export const tabsDoc: ComponentDoc = {
  slug: 'tabs',
  folder: 'tabs',
  name: 'Tabs',
  description:
    'Pestanas definidas como datos: una fila de cabeceras y, debajo, solo el contenido de la pestana activa. Guarda la pestana seleccionada en estado interno.',
  importStatement: "import { Tabs } from '@/components/ui/tabs';",
  anatomy: [
    '<Tabs',
    '  activeTab="general"',
    '  tabs={[{ tabKey, label, content, leftIcon?, rightIcon? }]}',
    '/>',
  ].join('\n'),
  members: [
    {
      name: 'Tabs',
      propsType: 'TabsProps',
      description:
        'Fila de cabeceras (`tablist`) seguida del `content` de la pestana activa. Cada entrada es un `Tab`: `tabKey` unico, `label`, `content` y opcionalmente `leftIcon`/`rightIcon`.',
      defaults: { tabs: '[]' },
      props: {
        tabs: 'Pestanas a mostrar. `tabKey` debe ser unico: identifica la pestana y es su `key`.',
        activeTab:
          'Clave de la pestana inicial. Si el valor cambia a otra clave, la seleccion se sincroniza; sin valor no hay pestana activa ni contenido hasta que el usuario elige una.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div role="tablist" /> + <div role="tab" aria-selected />',
    },
    {
      platform: 'Android / iOS',
      output: '<View role="tablist" /> + <Pressable role="tab" />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Las cabeceras tienen rol `tab` y estado `selected` dentro de un `tablist`; el nombre accesible es su `label`.',
        'El contenido no tiene rol `tabpanel` ni se asocia a su cabecera.',
        'Teclado (web): `Tab` recorre las cabeceras y `Enter` activa una; no hay navegacion con flechas.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No hay callback de cambio: el consumidor no recibe la pestana elegida.',
        'Solo se monta el contenido activo; al cambiar de pestana el anterior se desmonta y pierde su estado local. Guarda en el padre lo que deba conservarse.',
        'Volver a pasar el mismo `activeTab` no restablece la seleccion despues de que el usuario eligio otra pestana; tampoco hay respaldo si la clave deja de existir.',
        'Los colores usan tokens del tema (`background-0`, `typography-950`, `typography-600`, `outline-100`) y siguen el modo claro u oscuro. No desplaza las cabeceras cuando no caben.',
      ],
    },
  ],
  examples: [
    {
      id: 'TabsBasic',
      title: 'Pestanas basicas',
      description: '`activeTab` elige la pestana inicial.',
      Component: TabsBasic,
    },
    {
      id: 'TabsWithIcons',
      title: 'Con iconos',
      description: '`leftIcon` agrega un icono antes de la etiqueta.',
      Component: TabsWithIcons,
    },
    {
      id: 'TabsKeepState',
      title: 'Estado compartido',
      description:
        'El estado vive en el padre, por lo que sobrevive al cambio de pestana.',
      Component: TabsKeepState,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#tabs',
};
