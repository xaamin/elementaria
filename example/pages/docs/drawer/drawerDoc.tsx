import type { DrawerProps } from '@/components/ui/drawer';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { DrawerPlayground } from './DrawerPlayground';
import { DrawerAnchors } from './examples/DrawerAnchors';
import { DrawerBasic } from './examples/DrawerBasic';
import { DrawerSizes } from './examples/DrawerSizes';

const overlayBody = [
  'const [isOpen, setIsOpen] = useState(false);',
  '',
  'const close = () => {',
  '  setIsOpen(false);',
  '};',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    anchor:
      values.anchor === 'left'
        ? undefined
        : (String(values.anchor) as DrawerProps['anchor']),
    size:
      values.size === 'md'
        ? undefined
        : (String(values.size) as DrawerProps['size']),
  };
}

function playgroundSource(values: ControlValues) {
  const children = [
    '<Drawer.Header>',
    '  <Heading size="md">Detalle</Heading>',
    '</Drawer.Header>',
    '<Drawer.Body>',
    '  <Text>Informacion del registro.</Text>',
    '</Drawer.Body>',
    '<Drawer.Footer>',
    jsxElement(
      'Button',
      { variant: 'light', onPress: { expression: 'close' } },
      'Cerrar',
      2,
    ),
    '</Drawer.Footer>',
  ].join('\n');

  const drawer = jsxElement(
    'Drawer',
    {
      isOpen: { expression: 'isOpen' },
      ...playgroundProps(values),
      onClose: { expression: 'close' },
    },
    children,
    2,
  );

  return exampleSource(
    [
      "import { useState } from 'react';",
      '',
      "import { Button } from '@/components/ui/button';",
      "import { Drawer } from '@/components/ui/drawer';",
      "import { Heading } from '@/components/ui/heading';",
      "import { Text } from '@/components/ui/text';",
    ],
    [
      '<>',
      '  <Button onPress={() => setIsOpen(true)}>Abrir panel</Button>',
      drawer,
      '</>',
    ].join('\n'),
    { body: overlayBody },
  );
}

export const drawerDoc: ComponentDoc = {
  slug: 'drawer',
  folder: 'drawer',
  name: 'Drawer',
  description:
    'Panel modal que entra desde un borde de la pantalla, util para detalles y filtros sin abandonar la vista. Es controlado: el padre abre con `isOpen` y cierra en `onClose`.',
  importStatement: "import { Drawer } from '@/components/ui/drawer';",
  anatomy: [
    '<Drawer>',
    '  <Drawer.Header>',
    '    <Drawer.Close />',
    '  </Drawer.Header>',
    '  <Drawer.Body />',
    '  <Drawer.Footer />',
    '</Drawer>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'anchor',
        options: ['left', 'right', 'top', 'bottom'],
        default: 'left',
      },
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
        default: 'md',
      },
    ],
    render: (values) => <DrawerPlayground {...playgroundProps(values)} />,
    code: playgroundSource,
  },
  members: [
    {
      name: 'Drawer',
      propsType: 'DrawerProps',
      description:
        'Raiz del panel. Compone backdrop y contenido dentro de la capa del `OverlayProvider`; se monta cerrado y se abre tras el primer render aunque reciba `isOpen` desde el inicio. Solo reenvia las props declaradas.',
      defaults: { size: "'md'", anchor: "'left'" },
      props: {
        isOpen: 'Apertura controlada, obligatoria.',
        onClose:
          'Se invoca al pulsar el backdrop, `Escape` (web), el boton atras (Android) o `Drawer.Close`. Debe poner `isOpen` en `false`.',
        anchor:
          'Borde desde el que entra el panel: `left`, `right`, `top` o `bottom`.',
        size: 'Con `left`/`right` fija el ancho (xs `w-1/3` y `sm:w-1/5`, sm `w-2/5` y `sm:w-1/4`, md `w-1/2`, lg `w-3/4`, xl `w-5/6`, full `w-full`); con `top`/`bottom` el alto (`h-1/5`, `h-1/4`, `h-1/2`, `h-3/4`, `h-5/6`, `h-full`).',
        children: 'Secciones del panel: `Header`, `Body` y `Footer`.',
      },
    },
    {
      name: 'Drawer.Header',
      propsType: 'DrawerHeaderProps',
      description:
        'Fila superior con `justify-between` y `pb-4`: el titulo a la izquierda y `Drawer.Close` a la derecha. Recibe props de `View`.',
    },
    {
      name: 'Drawer.Body',
      propsType: 'DrawerBodyProps',
      description:
        'Contenido desplazable del panel (`mt-4 mb-6`); recibe props de `ScrollView`.',
    },
    {
      name: 'Drawer.Footer',
      propsType: 'DrawerFooterProps',
      description:
        'Acciones apiladas en orden inverso en pantallas pequenas y alineadas a la derecha desde `sm`. Recibe props de `View`.',
    },
    {
      name: 'Drawer.Close',
      propsType: 'DrawerCloseProps',
      description:
        'Boton pulsable que solicita el cierre llamando a `onClose`. No incluye icono: pasale un `Icon` como hijo y un `accessibilityLabel`.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div role="dialog" aria-modal="true" /> en la capa del OverlayProvider',
    },
    {
      platform: 'Android / iOS',
      output:
        '<View accessibilityViewIsModal /> en la capa del OverlayProvider',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'En web el panel se anuncia con rol `dialog` y `aria-modal="true"`; en nativo usa `accessibilityViewIsModal`.',
        'Mientras esta abierto el foco queda contenido en el panel y al cerrarse se restaura al elemento que lo tenia.',
        'Teclado (web): `Escape` solicita el cierre.',
        'Declara `accessibilityLabel` en `Drawer.Close` cuando solo contiene un icono.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Es controlado: backdrop, `Escape` y `Drawer.Close` solo llaman a `onClose`; si el padre no cambia `isOpen` el panel sigue abierto.',
        'Siempre se cierra con backdrop y teclado: no reenvia `closeOnOverlayClick` ni `isKeyboardDismissable`.',
        'No acepta `className` en la raiz; personaliza los miembros.',
        'El panel entra y sale con una animacion de deslizamiento desde su `anchor`.',
      ],
    },
  ],
  examples: [
    {
      id: 'DrawerBasic',
      title: 'Basico',
      description:
        'Panel a la derecha con boton de cierre en el encabezado y acciones en el pie.',
      Component: DrawerBasic,
    },
    {
      id: 'DrawerAnchors',
      title: 'Posicion',
      description: '`anchor` elige el borde desde el que entra el panel.',
      Component: DrawerAnchors,
    },
    {
      id: 'DrawerSizes',
      title: 'Tamanos',
      description: '`size` controla el ancho (o el alto con `top`/`bottom`).',
      Component: DrawerSizes,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#drawer',
};
