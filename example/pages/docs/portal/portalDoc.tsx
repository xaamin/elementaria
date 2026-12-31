import type { ComponentDoc } from '../types';
import { PortalBackdrop } from './examples/PortalBackdrop';
import { PortalConditional } from './examples/PortalConditional';
import { PortalFloating } from './examples/PortalFloating';

export const portalDoc: ComponentDoc = {
  slug: 'portal',
  folder: 'portal',
  name: 'Portal',
  description:
    'Renderiza sus hijos en la capa del `OverlayProvider`, fuera del contenedor actual. Es la base de las capas flotantes: no agrega backdrop, foco, bloqueo de interaccion ni posicionamiento.',
  importStatement: "import { Portal } from '@/components/ui/portal';",
  anatomy: '<Portal isOpen>{children}</Portal>',
  members: [
    {
      name: 'Portal',
      propsType: 'PortalProps',
      description:
        'Capa de overlay de Gluestack envuelta con un contrato congelado. Ocupa toda la capa (`absoluteFill`) y deja pasar los toques fuera de sus hijos.',
      defaults: {
        isOpen: 'false (no renderiza)',
        isKeyboardDismissable: 'true',
        animationPreset: "'fade'",
        useRNModal: 'false',
        useRNModalOnAndroid: 'false',
      },
      props: {
        children:
          'Contenido de la capa. Posicionalo tu mismo, por ejemplo con `absolute`.',
        isOpen:
          'Solo con `true` renderiza los hijos. Al pasar a `false` el portal se desmonta de inmediato, sin importar su valor inicial.',
        style:
          'Estilo de la capa, por ejemplo `zIndex`. En web la capa ya usa `zIndex: 9999`.',
        isKeyboardDismissable:
          'Mientras esta abierto, `Escape` (web) y el boton atras (Android) llaman a `onRequestClose`.',
        onRequestClose:
          'Solicitud de cierre por teclado o boton atras. No cierra el portal: actualiza `isOpen`.',
        animationPreset:
          'Con `slide` la capa usa `overflow: hidden`; con un `Modal` de React Native define su `animationType`.',
        useRNModal:
          'Renderiza dentro de un `Modal` transparente de React Native en lugar de la capa del proveedor.',
        useRNModalOnAndroid: 'Igual que `useRNModal`, solo en Android.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div /> absoluto (zIndex 9999, pointer-events box-none) en la capa del OverlayProvider',
    },
    {
      platform: 'Android / iOS',
      output:
        '<View pointerEvents="box-none" /> absoluto en la capa del OverlayProvider',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No agrega rol, `aria-modal`, contencion ni restauracion del foco. Para contenido modal usa `Modal`, `AlertDialog` o `Drawer`.',
        'Si compones un fondo pulsable, dale `accessibilityLabel` y un boton de cierre visible.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Requiere el `OverlayProvider` que ya montan `UIThemeProvider` y el layout raiz.',
        'Se oculta en cuanto `isOpen` deja de ser `true`, aunque se haya montado abierto; no reproduce animacion de salida. Tambien puedes montarlo condicionalmente (`{busy && <Portal isOpen>}`).',
        'Los toques fuera de sus hijos llegan a la vista inferior; agrega tu propio fondo si debes bloquearlos.',
        '`Loading` y `Select` ya montan su portal: no envuelvas cada campo en uno nuevo.',
      ],
    },
  ],
  examples: [
    {
      id: 'PortalFloating',
      title: 'Aviso flotante',
      description:
        '`isOpen` controla el portal, que posiciona su contenido con `absolute`.',
      Component: PortalFloating,
    },
    {
      id: 'PortalConditional',
      title: 'Montaje condicional',
      description:
        'Un indicador de carga sobre toda la vista que se monta solo mientras dura la operacion.',
      Component: PortalConditional,
    },
    {
      id: 'PortalBackdrop',
      title: 'Fondo propio',
      description:
        'El portal no bloquea la interaccion: esta capa compone su fondo y cierra con `onRequestClose`.',
      Component: PortalBackdrop,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#portal',
};
