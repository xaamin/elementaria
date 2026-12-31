import type { NavSize, NavTone } from '@/components/ui/navigation';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import {
  NavigationPlayground,
  type NavigationPlaygroundComponent,
} from './NavigationPlayground';
import { NavigationAdapter } from './examples/NavigationAdapter';
import { SidebarClassNames } from './examples/SidebarClassNames';
import { SidebarRenderItem } from './examples/SidebarRenderItem';
import { TabBarMore } from './examples/TabBarMore';

const TONES = [
  'neutral',
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
];

function playgroundProps(values: ControlValues) {
  const component = String(values.component) as NavigationPlaygroundComponent;
  const defaultTone = component === 'tabbar' ? 'primary' : 'neutral';

  return {
    component,
    tone:
      values.tone === defaultTone
        ? undefined
        : (String(values.tone) as NavTone),
    size: values.size === 'md' ? undefined : (String(values.size) as NavSize),
    showLabels: values.showLabels === true ? undefined : false,
  };
}

const preamble = [
  'const tools: NavItem[] = [',
  "  { href: '/facturas', label: 'Facturas', icon: FileTextIcon },",
  "  { href: '/clientes', label: 'Clientes', icon: UsersIcon },",
  "  { href: '/buzon', label: 'Buzon', icon: InboxIcon, badge: 3 },",
  '];',
  '',
  'const rest: NavItem[] = [',
  "  { href: '/uso', label: 'Uso', icon: ChartColumnIcon },",
  "  { href: '/ajustes', label: 'Ajustes', icon: SettingsIcon },",
  '];',
].join('\n');

function playgroundSource(values: ControlValues) {
  const { component, tone, size, showLabels } = playgroundProps(values);
  let element: string;

  if (component === 'tabbar') {
    element = jsxElement('TabBar', {
      items: { expression: 'tools' },
      more: { expression: '[{ items: rest }]' },
      moreLabel: 'Mas',
      tone,
      size,
      showLabels: showLabels === false ? { expression: 'false' } : undefined,
    });
  } else {
    element = jsxElement('Sidebar', {
      variant: component === 'sidebar-expanded' ? 'expanded' : undefined,
      items: { expression: '[{ items: tools }, { items: rest }]' },
      tone,
      size,
    });
  }

  return exampleSource(
    [
      'import {',
      '  ChartColumnIcon,',
      '  FileTextIcon,',
      '  InboxIcon,',
      '  SettingsIcon,',
      '  UsersIcon,',
      "} from 'lucide-react-native';",
      '',
      'import {',
      component === 'tabbar' ? '  TabBar,' : '  Sidebar,',
      '  type NavItem,',
      "} from '@/components/ui/navigation';",
    ],
    element,
    { preamble },
  );
}

export const navigationDoc: ComponentDoc = {
  slug: 'navigation',
  folder: 'navigation',
  name: 'Navigation',
  description:
    'La navegacion de una app: `Sidebar` (barra lateral `mini` o `expanded`), `TabBar` (pestanas al pie con «More») y `NavDrawer`. No dependen del router: reciben la ruta actual y la forma de navegar de un adaptador en `NavigationProvider`, o por props.',
  importStatement:
    "import { NavigationProvider, Sidebar, TabBar, NavDrawer } from '@/components/ui/navigation';",
  anatomy: [
    '<NavigationProvider value={{ pathname, navigate }}>',
    '  <Sidebar items={groups} />',
    '  <TabBar items={tabs} more={groups} />',
    '</NavigationProvider>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'component',
        options: ['sidebar-mini', 'sidebar-expanded', 'tabbar'],
        default: 'sidebar-mini',
      },
      { type: 'select', name: 'tone', options: TONES, default: 'neutral' },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      { type: 'boolean', name: 'showLabels', default: true },
    ],
    render: (values) => <NavigationPlayground {...playgroundProps(values)} />,
    code: playgroundSource,
  },
  members: [
    {
      name: 'NavigationProvider',
      propsType: 'NavigationProviderProps',
      description:
        'Da a los componentes de abajo el adaptador del router: `pathname`, `navigate(href)` e `isActive?(pathname, href)`. Se monta una vez; sin el, nada esta activo y pulsar no hace nada.',
      props: {
        value:
          '`NavigationAdapter` del router del proyecto (Expo Router, React Navigation, estado propio).',
        children: 'Los layouts que usan la navegacion.',
      },
    },
    {
      name: 'Sidebar',
      propsType: 'SidebarProps',
      description:
        'Barra lateral con los destinos en grupos. `mini` es un riel de iconos; `expanded` agrega los textos y los titulos de los grupos. Los grupos hacen scroll; `header` y `footer` quedan fijos.',
      defaults: {
        variant: "'mini'",
        tone: "'neutral'",
        size: "'md'",
        showGroupLabels: "variant === 'expanded'",
      },
      props: {
        items: '`NavGroup[]`: `{ label?, items: NavItem[] }`.',
        variant: '`mini` (`w-16`, solo iconos) o `expanded` (`w-[260px]`).',
        tone: 'Colores del item activo, de las variantes `ToneVariant`.',
        size: 'Icono, alto del item y texto: `sm`, `md` o `lg`.',
        showGroupLabels: 'Muestra el `label` de cada grupo.',
        header: 'Arriba de los items, como un logo.',
        footer: 'Al pie de la barra, como el menu de la cuenta.',
        classNames:
          '`root`, `content`, `group`, `groupLabel`, `header`, `footer` y las partes del item (`item`, `icon`, `label` por estado; `badge`, `badgeText`).',
        renderItem:
          'Dibuja el contenido de cada item con `(item, { active, hovered, pressed, disabled })`; la navegacion y la accesibilidad quedan en el componente.',
        renderGroupLabel: 'Dibuja el titulo de cada grupo.',
        activeHref: 'Ruta actual; gana al proveedor.',
        onNavigate: 'Navega con `(href, item)` en lugar del proveedor.',
      },
    },
    {
      name: 'TabBar',
      propsType: 'TabBarProps',
      description:
        'Pestanas al pie de una pantalla angosta. Con `more` (o sobrantes de `maxItems`) agrega «More», que abre el resto en un `NavDrawer`. No se oculta sola en pantallas anchas: usa `classNames.root`.',
      defaults: {
        tone: "'primary'",
        size: "'md'",
        showLabels: 'true',
        moreLabel: '`more` de los textos (`More`)',
        moreIcon: '`EllipsisIcon`',
      },
      props: {
        items: '`NavItem[]`; conviene no pasar de cuatro.',
        more: '`NavGroup[]` del drawer de «More».',
        maxItems:
          'Pestanas visibles contando «More»; las que sobran van primero en su drawer.',
        showLabels: 'Textos bajo los iconos.',
        moreLabel: 'Texto de «More».',
        moreIcon: 'Icono de «More».',
        tone: 'Colores de la pestana activa.',
        size: '`sm`, `md` o `lg`.',
        classNames:
          'Las partes del item mas `root` (la barra) y `more` (la pestana «More», por estado).',
        drawerClassNames: '`NavDrawerClassNames` del drawer de «More».',
        renderItem:
          'Dibuja cada pestana, «More» incluida (`href` `#more`); no los items del drawer.',
        activeHref: 'Ruta actual; gana al proveedor.',
        onNavigate: 'Navega con `(href, item)` en lugar del proveedor.',
      },
    },
    {
      name: 'NavDrawer',
      propsType: 'NavDrawerProps',
      description:
        'Destinos en un `Drawer`, con icono y texto, en grupos separados por un `Divider`. Elegir uno lo cierra y despues navega.',
      defaults: {
        anchor: "'left'",
        drawerSize: "'lg'",
        tone: "'neutral'",
        size: "'md'",
        showGroupLabels: 'false',
      },
      props: {
        isOpen: 'Apertura controlada.',
        onClose: 'Cierra el drawer; tambien se llama al elegir un item.',
        title: 'Encabezado del drawer.',
        groups: '`NavGroup[]`.',
        anchor: 'Lado desde el que entra.',
        drawerSize: 'Ancho del `Drawer`.',
        tone: 'Colores del item activo.',
        size: '`sm`, `md` o `lg`.',
        showGroupLabels: 'Muestra el `label` de cada grupo.',
        footer: 'Despues de los grupos.',
        classNames:
          '`content` (el panel), `title`, `body`, `group`, `groupLabel`, `divider` y las partes del item.',
        renderItem: 'Dibuja el contenido de cada item.',
        renderGroupLabel: 'Dibuja el titulo de cada grupo.',
        activeHref: 'Ruta actual; gana al proveedor.',
        onNavigate: 'Navega con `(href, item)` en lugar del proveedor.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div role="tablist"> con <div role="tab" aria-selected>; los items de Sidebar y NavDrawer son role="button" con aria-selected',
    },
    {
      platform: 'Android / iOS',
      output:
        '<Pressable accessibilityRole="tab" | "button" accessibilityState={{ selected }} />',
    },
  ],
  notes: [
    {
      title: 'Personalizacion',
      items: [
        '`tone` colorea el activo con una prop; `classNames` cambia cada parte; `NavItem.classNames` un solo item; `renderItem` dibuja el contenido.',
        'Los estados se aplican en orden y los ultimos ganan: `base`, `hover` (solo web), `pressed`, `active`, `disabled`.',
        'Todo pasa por `cn` (`tailwind-merge`): una clase propia reemplaza la del componente. Escribe clases completas y literales.',
      ],
    },
    {
      title: 'Accesibilidad',
      items: [
        'Cada item se anuncia con su `label` y `selected` cuando esta activo; una insignia numerica agrega su conteo (`navBadge`: `Inbox, 3`).',
        'Un item `disabled` no navega y se anuncia deshabilitado.',
        'En nativo el `tablist` de `TabBar` no es un elemento accesible propio; sus pestanas si.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Un item esta activo cuando la ruta es su `href` o una subruta, por segmentos completos; `isActive` del adaptador lo reemplaza.',
        'Pulsar el item de la ruta actual no navega; desde una subruta regresa al item.',
        'Con Expo Router, el adaptador debe usar `navigate` para que un layout `Tabs` conserve sus pantallas.',
      ],
    },
  ],
  examples: [
    {
      id: 'NavigationAdapter',
      title: 'Adaptador',
      description:
        'Sin router: la ruta es un estado y `navigate` lo cambia. Con Expo Router se pasan `usePathname()` y `navigate` de `useRouter()`.',
      Component: NavigationAdapter,
    },
    {
      id: 'TabBarMore',
      title: 'Pestanas y «Mas»',
      description:
        '`maxItems` manda la pestana que sobra al drawer de «Mas», junto con `more`.',
      Component: TabBarMore,
    },
    {
      id: 'SidebarClassNames',
      title: 'Clases por parte y estado',
      description:
        'Un riel oscuro con `classNames` por estado y un item con sus propias clases.',
      Component: SidebarClassNames,
    },
    {
      id: 'SidebarRenderItem',
      title: 'Item propio',
      description:
        '`renderItem` dibuja el contenido; el item sigue navegando y anunciandose.',
      Component: SidebarRenderItem,
    },
  ],
  guide:
    'components/ui/docs/acciones-y-navegacion.md#navegacion-sidebar-tabbar-y-navdrawer',
};
