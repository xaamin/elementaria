import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { AlertDialogPlayground } from './AlertDialogPlayground';
import { AlertDialogBasic } from './examples/AlertDialogBasic';
import { AlertDialogLoading } from './examples/AlertDialogLoading';
import { AlertDialogSizes } from './examples/AlertDialogSizes';
import { AlertDialogWithClose } from './examples/AlertDialogWithClose';

const overlayBody = [
  'const [isOpen, setIsOpen] = useState(false);',
  '',
  'const close = () => {',
  '  setIsOpen(false);',
  '};',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    size: values.size === 'md' ? undefined : String(values.size),
    closeOnOverlayClick:
      values.closeOnOverlayClick === true ? undefined : { expression: 'false' },
    isKeyboardDismissable:
      values.isKeyboardDismissable === true
        ? undefined
        : { expression: 'false' },
  };
}

function playgroundSource(values: ControlValues) {
  const title = String(values.title) || 'Dialogo';

  const children = [
    '<AlertDialog.Header>',
    `  <Heading size="md">${title}</Heading>`,
    '</AlertDialog.Header>',
    '<AlertDialog.Body>',
    '  <Text>Revisa la informacion antes de continuar.</Text>',
    '</AlertDialog.Body>',
    '<AlertDialog.Footer>',
    jsxElement(
      'Button',
      { variant: 'light', onPress: { expression: 'close' } },
      'Cancelar',
      2,
    ),
    '  <Button onPress={close}>Continuar</Button>',
    '</AlertDialog.Footer>',
  ].join('\n');

  const dialog = jsxElement(
    'AlertDialog',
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
      "import { AlertDialog } from '@/components/ui/alert-dialog';",
      "import { Button } from '@/components/ui/button';",
      "import { Heading } from '@/components/ui/heading';",
      "import { Text } from '@/components/ui/text';",
    ],
    [
      '<>',
      '  <Button onPress={() => setIsOpen(true)}>Abrir dialogo</Button>',
      dialog,
      '</>',
    ].join('\n'),
    { body: overlayBody },
  );
}

export const alertDialogDoc: ComponentDoc = {
  slug: 'alert-dialog',
  folder: 'alert-dialog',
  name: 'AlertDialog',
  description:
    'Dialogo modal controlado para avisos y confirmaciones con contenido propio. Compone backdrop y contenido de Gluestack; el consumidor controla `isOpen` y decide cuando cerrar.',
  importStatement:
    "import { AlertDialog } from '@/components/ui/alert-dialog';",
  anatomy: [
    '<AlertDialog>',
    '  <AlertDialog.Header>',
    '    <AlertDialog.Close />',
    '  </AlertDialog.Header>',
    '  <AlertDialog.Body />',
    '  <AlertDialog.Footer />',
    '</AlertDialog>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'full'],
        default: 'md',
      },
      { type: 'boolean', name: 'closeOnOverlayClick', default: true },
      { type: 'boolean', name: 'isKeyboardDismissable', default: true },
      { type: 'text', name: 'title', default: 'Confirmar operacion' },
    ],
    render: (values) => (
      <AlertDialogPlayground
        size={values.size === 'md' ? undefined : String(values.size)}
        closeOnOverlayClick={values.closeOnOverlayClick === true}
        isKeyboardDismissable={values.isKeyboardDismissable === true}
        title={String(values.title)}
      />
    ),
    code: playgroundSource,
  },
  members: [
    {
      name: 'AlertDialog',
      propsType: 'AlertDialogProps',
      description:
        'Raiz del dialogo. Renderiza backdrop y contenido dentro de la capa del `OverlayProvider`; se monta cerrado y se abre tras el primer render aunque reciba `isOpen` desde el inicio.',
      defaults: {
        isOpen: 'false (cerrado)',
        size: "'md'",
        closeOnOverlayClick: 'true',
        isKeyboardDismissable: 'true',
        avoidKeyboard: 'false',
      },
      props: {
        isOpen:
          'Apertura controlada. Solo `true` abre el dialogo; el componente no se cierra por si solo.',
        onClose:
          'Se invoca al pulsar el backdrop, `Escape` (web), el boton atras (Android) o `AlertDialog.Close`. Debe poner `isOpen` en `false`.',
        size: 'Ancho del contenido: xs `max-w-[360px]`, sm `max-w-[420px]`, md `max-w-[510px]`, lg `max-w-[640px]` o `full`. Otros valores no aplican ancho.',
        className:
          'Clases del contenido (`AlertDialogContent`), no de la raiz; se combinan con las de la plantilla.',
        closeOnOverlayClick:
          'Con `false` pulsar el backdrop no solicita el cierre.',
        isKeyboardDismissable:
          'Con `false` `Escape` (web) y el boton atras (Android) no solicitan el cierre.',
        avoidKeyboard:
          'Agrega un espacio inferior del alto del teclado para que no tape el contenido.',
        children: 'Secciones del dialogo: `Header`, `Body` y `Footer`.',
      },
    },
    {
      name: 'AlertDialog.Header',
      propsType: 'AlertDialogHeaderProps',
      description:
        'Fila superior con `justify-between`: el titulo a la izquierda y `AlertDialog.Close` a la derecha. Recibe props de `View`.',
    },
    {
      name: 'AlertDialog.Body',
      propsType: 'AlertDialogBodyProps',
      description:
        'Contenido desplazable del dialogo; recibe props de `ScrollView`.',
    },
    {
      name: 'AlertDialog.Footer',
      propsType: 'AlertDialogFooterProps',
      description:
        'Fila de acciones alineada a la derecha con `gap-3`. Recibe props de `View`.',
    },
    {
      name: 'AlertDialog.Close',
      propsType: 'AlertDialogCloseProps',
      description:
        'Boton pulsable que solicita el cierre llamando a `onClose`. No incluye icono: pasale un `Icon` como hijo y un `accessibilityLabel`. Un `onPress` propio reemplaza la solicitud de cierre.',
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
        'Mientras esta abierto el foco queda contenido en el dialogo y al cerrarse se restaura al elemento que lo tenia.',
        'Teclado (web): `Escape` solicita el cierre salvo con `isKeyboardDismissable={false}`.',
        'Usa un `Heading` en `AlertDialog.Header` como titulo y `accessibilityLabel` en `AlertDialog.Close`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Es controlado: backdrop, `Escape` y `AlertDialog.Close` solo llaman a `onClose`; si el consumidor no cambia `isOpen` el dialogo sigue abierto.',
        'No ejecuta peticiones ni espera promesas: el consumidor mantiene `busy`, bloquea el cierre y presenta los errores.',
        'Requiere el `OverlayProvider` que ya montan `UIThemeProvider` y el layout raiz; no montes proveedores por dialogo.',
        'En web, los `Dropdown` abiertos dentro del dialogo se apilan por encima de el.',
      ],
    },
  ],
  examples: [
    {
      id: 'AlertDialogBasic',
      title: 'Basico',
      description:
        'Un disparador abre el dialogo; ambas acciones cierran con el estado del consumidor.',
      Component: AlertDialogBasic,
    },
    {
      id: 'AlertDialogWithClose',
      title: 'Con boton de cierre',
      description:
        '`AlertDialog.Close` con un icono y `accessibilityLabel` en el encabezado.',
      Component: AlertDialogWithClose,
    },
    {
      id: 'AlertDialogLoading',
      title: 'Operacion en curso',
      description:
        'Mientras la accion se ejecuta, `indeterminate` muestra el progreso y el dialogo no se cierra con backdrop ni teclado.',
      Component: AlertDialogLoading,
    },
    {
      id: 'AlertDialogSizes',
      title: 'Tamanos',
      description: '`size` controla el ancho maximo del contenido.',
      Component: AlertDialogSizes,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#alertdialog',
};
