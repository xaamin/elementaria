import type { ButtonVariant } from '@/components/ui/button';
import { Dropdown, type DropdownProps } from '@/components/ui/dropdown';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { DropdownBasic } from './examples/DropdownBasic';
import { DropdownControlled } from './examples/DropdownControlled';
import { DropdownKeepOpen } from './examples/DropdownKeepOpen';
import { DropdownLong } from './examples/DropdownLong';
import { DropdownPlacement } from './examples/DropdownPlacement';
import { DropdownWithIcons } from './examples/DropdownWithIcons';

type Placement = NonNullable<DropdownProps['placement']>;

const placements: readonly Placement[] = [
  'bottom right',
  'bottom left',
  'bottom',
  'top',
  'top left',
  'top right',
  'right',
  'right top',
  'right bottom',
  'left',
  'left top',
  'left bottom',
];

const items = ['Editar', 'Duplicar', 'Eliminar'];

function playgroundProps(values: ControlValues) {
  return {
    placement:
      values.placement === 'bottom right'
        ? undefined
        : String(values.placement),
    variant:
      values.variant === 'light'
        ? undefined
        : (values.variant as ButtonVariant),
    label: String(values.children) || 'Acciones',
  };
}

function snippet(values: ControlValues) {
  const { placement, variant, label } = playgroundProps(values);

  const menu = jsxElement(
    'Dropdown.Menu',
    {},
    items
      .map((item) =>
        jsxElement(
          'Dropdown.Item',
          { size: 'sm', onPress: { expression: '() => {}' } },
          item,
        ),
      )
      .join('\n'),
  );

  return jsxElement(
    'Dropdown',
    { placement },
    [jsxElement('Dropdown.Toggle', { variant }, label), menu].join('\n'),
  );
}

export const dropdownDoc: ComponentDoc = {
  slug: 'dropdown',
  folder: 'dropdown',
  name: 'Dropdown',
  description:
    'Menu de acciones desplegable sobre el `Menu` de Gluestack. Convierte `Dropdown.Toggle` en un `Button` que abre el menu y cada `Dropdown.Item` en una opcion pulsable que lo cierra al elegirla.',
  importStatement: "import { Dropdown } from '@/components/ui/dropdown';",
  anatomy: [
    '<Dropdown>',
    '  <Dropdown.Toggle />',
    '  <Dropdown.Menu>',
    '    <Dropdown.Item />',
    '    <Dropdown.Divider />',
    '  </Dropdown.Menu>',
    '</Dropdown>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'placement',
        options: placements,
        default: 'bottom right',
      },
      {
        type: 'select',
        name: 'variant',
        options: ['light', 'primary', 'secondary', 'dark'],
        default: 'light',
      },
      { type: 'text', name: 'children', default: 'Acciones' },
    ],
    render: (values) => {
      const { placement, variant, label } = playgroundProps(values);

      return (
        <Dropdown placement={placement as Placement | undefined}>
          <Dropdown.Toggle variant={variant}>{label}</Dropdown.Toggle>
          <Dropdown.Menu>
            {items.map((item) => (
              <Dropdown.Item
                key={item}
                size="sm"
              >
                {item}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Dropdown } from '@/components/ui/dropdown';"],
        snippet(values),
      ),
  },
  members: [
    {
      name: 'Dropdown',
      propsType: 'DropdownProps',
      description:
        'Raiz. Espera exactamente dos hijos: el trigger (primero) y `Dropdown.Menu` (segundo). Se monta cerrado y monta el menu en una capa propia mientras esta abierto.',
      props: {
        children:
          'Trigger y `Dropdown.Menu`, en ese orden. El trigger puede ser `Dropdown.Toggle` o un elemento cuyos hijos directos incluyan un `Dropdown.Toggle` (por ejemplo, un `ButtonGroup`).',
        placement:
          'Posicion del menu respecto al trigger. Se invierte si no cabe en la pantalla. Por defecto `bottom right`.',
        show: 'Abre o cierra el menu desde fuera. Combinalo con `onOpen` y `onClose` para mantener el estado sincronizado.',
        onOpen: 'Se invoca al abrir el menu.',
        onClose:
          'Se invoca al cerrar el menu: al elegir un item, pulsar fuera o con `Escape`.',
        className:
          'Clases del contenedor del menu (la lista desplegada), no del trigger.',
        textValue:
          'Texto de busqueda por tecleo para todos los items. Sin el, cada item usa su propio texto.',
        flip: 'Sin efecto: el menu ya se invierte automaticamente.',
        focusFirstItemOnShow:
          'Foco inicial en web. `keyboard` (por defecto) enfoca el primer item habilitado solo al abrir con el teclado; `true`, tambien al abrir con clic; `false` deja el foco en la lista y la primera flecha empieza por el primer o el ultimo item habilitado.',
        onSelect:
          'Se reenvia al menu sin adaptacion; no se invoca al elegir un item. Usa `onPress` en cada `Dropdown.Item`.',
        onToggle:
          'Se reenvia al menu sin adaptacion; no se invoca al abrir o cerrar. Usa `onOpen` y `onClose`.',
      },
    },
    {
      name: 'Dropdown.Toggle',
      propsType: 'DropdownToggleProps',
      description:
        'Trigger del menu. Se renderiza como un `Button` con las props de apertura del menu y acepta las props de `Button`.',
      defaults: {
        size: "'sm'",
        variant: "'light' (trigger directo)",
      },
      props: {
        children: 'Contenido del boton.',
        variant:
          'Variante del `Button`. Es `light` cuando el toggle es el trigger directo y `primary` dentro de otro elemento.',
        size: 'Tamano del `Button`.',
        onPress:
          'Sustituye el handler que abre el menu: con `onPress` propio el toggle ya no lo abre.',
        accessibilityLabel: 'Nombre accesible del trigger.',
        id: 'Se reenvia al `Button`.',
        className: 'Clases del `Button`.',
      },
    },
    {
      name: 'Dropdown.Menu',
      propsType: 'DropdownMenuProps',
      description:
        'Marcador que agrupa los items. Solo se leen sus hijos; ninguna de sus props llega a un contenedor.',
      props: {
        className:
          'Sin efecto. Para el ancho usa `className` de la raiz o de cada item.',
        align: 'Sin efecto. Usa `placement` en la raiz.',
        alignRight: 'Sin efecto. Usa `placement` en la raiz.',
        show: 'Sin efecto. Usa `show` en la raiz.',
        as: 'Sin efecto.',
        flip: 'Sin efecto.',
        onSelect: 'Sin efecto.',
        popperConfig: 'Sin efecto.',
        renderOnMount: 'Sin efecto.',
        rootCloseEvent: 'Sin efecto.',
      },
    },
    {
      name: 'Dropdown.Item',
      propsType: 'DropdownItemProps',
      description:
        'Opcion del menu. Los textos se envuelven en una etiqueta del menu y los elementos (iconos) se conservan; base `px-4 gap-4`.',
      props: {
        children:
          'Texto y/o iconos de la opcion. El primer texto se usa para la busqueda por tecleo.',
        size: 'Padding vertical: sm `py-2`, md `py-4`, lg `py-6`, xl `py-8`. Sin valor usa el de la plantilla.',
        onPress: 'Accion al elegir la opcion.',
        closeOnSelect:
          '`false` mantiene el menu abierto tras elegir la opcion. Por defecto se cierra.',
        disabled: 'Atenua la opcion e impide elegirla.',
        className: 'Clases de la opcion; se combinan con las calculadas.',
        href: 'Se reenvia a la opcion; no navega con Expo Router.',
        onClick:
          'Se reenvia sin adaptacion; usa `onPress` para la accion de la opcion.',
        onSelect:
          'Se reenvia sin adaptacion; usa `onPress` para la accion de la opcion.',
        active: 'Se reenvia sin adaptacion; no marca la opcion como activa.',
        eventKey: 'Se reenvia sin adaptacion.',
      },
    },
    {
      name: 'Dropdown.Divider',
      propsType: 'DropdownDividerProps',
      description:
        'Separador horizontal de 1px (`bg-border h-px`) entre grupos de opciones.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<button /> + capa de overlay con <div role="menuitem" /> por item',
    },
    {
      platform: 'Android / iOS',
      output: '<Pressable /> + Popover con <Pressable role="menuitem" />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El trigger se anuncia como `button`; si solo contiene un icono, declara `accessibilityLabel` en `Dropdown.Toggle`.',
        'Las opciones tienen rol `menuitem`; las deshabilitadas se anuncian con `aria-disabled`.',
        'Teclado (web): `Enter` o `Espacio` abren el menu, las flechas recorren las opciones, escribir una letra salta a la opcion que empieza con ella y `Escape` lo cierra.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Se monta siempre cerrado y se abre tras el primer render, aunque reciba `show` desde el inicio.',
        'En web el menu se monta en el proveedor de overlays con `zIndex` 9000, por debajo de los dialogos; dentro de `Modal`, `Drawer` o `AlertDialog` usa 10000, por encima de su dialogo.',
        'No admite fragmentos, textos ni hijos ausentes en lugar del trigger o del menu: usa la estructura de la anatomia.',
        'La altura del menu se calcula al abrirlo: muestra todas sus opciones y solo se desplaza si no caben en el espacio libre de la pantalla.',
        'Elegir una opcion la ejecuta y cierra el menu, salvo con `closeOnSelect={false}`.',
      ],
    },
  ],
  examples: [
    {
      id: 'DropdownBasic',
      title: 'Menu de acciones',
      description:
        'Opciones con `onPress` y un `Dropdown.Divider` antes de la accion destructiva.',
      Component: DropdownBasic,
    },
    {
      id: 'DropdownWithIcons',
      title: 'Con iconos',
      description:
        'Los iconos se conservan junto al texto; `disabled` bloquea una opcion.',
      Component: DropdownWithIcons,
    },
    {
      id: 'DropdownPlacement',
      title: 'Posicion',
      description: '`placement` coloca el menu respecto al trigger.',
      Component: DropdownPlacement,
    },
    {
      id: 'DropdownLong',
      title: 'Muchas opciones',
      description:
        'El menu toma la altura de sus opciones, hasta el espacio libre de la pantalla.',
      Component: DropdownLong,
    },
    {
      id: 'DropdownKeepOpen',
      title: 'Mantener abierto',
      description:
        '`closeOnSelect={false}` permite elegir varias veces sin cerrar el menu.',
      Component: DropdownKeepOpen,
    },
    {
      id: 'DropdownControlled',
      title: 'Controlado',
      description:
        '`show` con `onOpen` y `onClose` abre el menu desde otra accion.',
      Component: DropdownControlled,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#dropdown',
};
