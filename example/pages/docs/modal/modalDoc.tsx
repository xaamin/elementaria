import type { ModalProps } from '@/components/ui/modal';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ModalPlayground } from './ModalPlayground';
import { ModalBasic } from './examples/ModalBasic';
import { ModalClosable } from './examples/ModalClosable';
import { ModalCustomHeader } from './examples/ModalCustomHeader';
import { ModalSizes } from './examples/ModalSizes';

const overlayBody = [
  'const [isOpen, setIsOpen] = useState(false);',
  '',
  'const close = () => {',
  '  setIsOpen(false);',
  '};',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    size:
      values.size === 'md'
        ? undefined
        : (String(values.size) as ModalProps['size']),
    closable: values.closable === true,
    backdrop: values.backdrop === true ? undefined : { expression: 'false' },
  };
}

function playgroundSource(values: ControlValues) {
  const header = String(values.header) || 'Detalle';

  const children = [
    `<Modal.Header>${header}</Modal.Header>`,
    '<Modal.Body>',
    '  <Text>Contenido del registro.</Text>',
    '</Modal.Body>',
    '<Modal.Footer>',
    jsxElement(
      'Button',
      { variant: 'light', onPress: { expression: 'close' } },
      'Cerrar',
      2,
    ),
    '</Modal.Footer>',
  ].join('\n');

  const modal = jsxElement(
    'Modal',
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
      "import { Modal } from '@/components/ui/modal';",
      "import { Text } from '@/components/ui/text';",
    ],
    [
      '<>',
      '  <Button onPress={() => setIsOpen(true)}>Abrir modal</Button>',
      modal,
      '</>',
    ].join('\n'),
    { body: overlayBody },
  );
}

export const modalDoc: ComponentDoc = {
  slug: 'modal',
  folder: 'modal',
  name: 'Modal',
  description:
    'Ventana modal para detalles y formularios breves. Compone backdrop y contenido de Gluestack, convierte un texto del encabezado en titulo y puede agregar un boton de cierre con `closable`.',
  importStatement: "import { Modal } from '@/components/ui/modal';",
  anatomy: [
    '<Modal>',
    '  <Modal.Header>',
    '    <Modal.Title />',
    '  </Modal.Header>',
    '  <Modal.Body />',
    '  <Modal.Footer />',
    '</Modal>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
        default: 'md',
      },
      { type: 'boolean', name: 'closable', default: false },
      { type: 'boolean', name: 'backdrop', default: true },
      { type: 'text', name: 'header', default: 'Detalle' },
    ],
    render: (values) => {
      const { size, closable } = playgroundProps(values);

      return (
        <ModalPlayground
          size={size}
          closable={closable}
          backdrop={values.backdrop === true}
          header={String(values.header)}
        />
      );
    },
    code: playgroundSource,
  },
  members: [
    {
      name: 'Modal',
      propsType: 'ModalProps',
      description:
        'Raiz del modal. Renderiza backdrop y contenido dentro de la capa del `OverlayProvider`; se monta cerrado y se abre tras el primer render aunque reciba `isOpen` desde el inicio.',
      defaults: {
        isOpen: 'false',
        backdrop: 'true',
        closable: 'false',
        size: "'md'",
      },
      props: {
        isOpen:
          'Apertura. Sincroniza un estado local: al cambiar a `true` abre y a `false` cierra.',
        onClose:
          'Se invoca despues de que el modal se oculta por el backdrop, `Escape` (web), el boton atras (Android) o el boton de `closable`. Pon `isOpen` en `false` para poder reabrirlo.',
        size: 'Ancho del contenido: xs `max-w-[360px]`, sm `max-w-[420px]`, md `max-w-[510px]`, lg `max-w-[640px]`, xl `w-[95%]` con `max-w-[800px]` o `full`.',
        closable:
          'Agrega al `Modal.Header` hijo directo un boton de icono con nombre accesible "Cerrar".',
        backdrop: 'Con `false` no hay fondo oscuro ni cierre al pulsar fuera.',
        closeOnOverlayClick:
          'Con `false` pulsar el fondo no cierra el modal. Por defecto `true`.',
        isKeyboardDismissable:
          'Con `false` `Escape` (web) no cierra el modal. Por defecto `true`.',
        avoidKeyboard:
          'Desplaza el contenido hacia arriba cuando el teclado (nativo) esta abierto.',
        initialFocusRef:
          'Elemento que recibe el foco al abrir; por defecto el primero enfocable del contenido.',
        finalFocusRef:
          'Elemento que recibe el foco al cerrar; por defecto el que lo tenia antes de abrir.',
        className:
          'Clases del contenido del modal; se combinan con las del `size`.',
        children: 'Secciones del modal: `Header`, `Body` y `Footer`.',
      },
    },
    {
      name: 'Modal.Header',
      propsType: 'ModalHeaderProps',
      description:
        'Fila superior con `justify-between`. Si su hijo es un texto lo envuelve en `Modal.Title`; con contenido propio usa `Modal.Title` explicitamente.',
      props: {
        closable:
          'Muestra el boton de cierre. Lo inyecta la raiz en los `Modal.Header` hijos directos; no es necesario pasarlo.',
      },
    },
    {
      name: 'Modal.Title',
      propsType: 'ModalTitleProps',
      description:
        'Titulo del modal: un `Heading` con `pb-2`. Acepta las props de `Heading`.',
      defaults: { size: "'md'" },
      props: {
        size: 'Tamano del encabezado.',
        as: 'Componente que se renderiza en lugar del encabezado.',
      },
    },
    {
      name: 'Modal.Body',
      propsType: 'ModalBodyProps',
      description:
        'Contenido desplazable (`ScrollView`). Su `ref` apunta al `ScrollView`, de modo que `scrollTo` y `scrollToEnd` funcionan en web y nativo.',
    },
    {
      name: 'Modal.Footer',
      propsType: 'ModalFooterProps',
      description:
        'Fila de acciones alineada a la derecha con `gap-2` y `pt-6`. Recibe props de `View`.',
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
        'En web el contenido se anuncia con rol `dialog` y `aria-modal="true"`; en nativo usa `accessibilityViewIsModal`.',
        'Un texto en `Modal.Header` se renderiza como encabezado; el boton de `closable` tiene el nombre accesible "Cerrar".',
        'Mientras esta abierto el foco queda contenido en el modal y al cerrarse se restaura al elemento que lo tenia.',
        'Teclado (web): `Escape` cierra el modal salvo con `isKeyboardDismissable={false}`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'A diferencia de `AlertDialog` y `Drawer`, se oculta por si solo con backdrop, `Escape` o `closable` y despues llama a `onClose`. Actualiza `isOpen` en `onClose`: si queda en `true` no podra reabrirse.',
        'Las acciones del pie no cierran el modal: llama a tu handler y pon `isOpen` en `false`.',
        '`closable` solo llega a un `Modal.Header` hijo directo; si lo envuelves en otro elemento no aparece el boton.',
        'En web, los `Dropdown` abiertos dentro del modal se apilan por encima de el.',
      ],
    },
  ],
  examples: [
    {
      id: 'ModalBasic',
      title: 'Basico',
      description:
        'Encabezado de texto, cuerpo y acciones; el consumidor cierra desde el pie.',
      Component: ModalBasic,
    },
    {
      id: 'ModalClosable',
      title: 'Con boton de cierre',
      description: '`closable` agrega el boton "Cerrar" al encabezado.',
      Component: ModalClosable,
    },
    {
      id: 'ModalCustomHeader',
      title: 'Encabezado personalizado',
      description:
        'Con contenido propio en el encabezado usa `Modal.Title` para el titulo.',
      Component: ModalCustomHeader,
    },
    {
      id: 'ModalSizes',
      title: 'Tamanos',
      description: '`size` controla el ancho maximo del contenido.',
      Component: ModalSizes,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#modal',
};
