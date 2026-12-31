import type { ComponentDoc } from '../types';
import { StickyFooterActions } from './examples/StickyFooterActions';
import { StickyFooterScroll } from './examples/StickyFooterScroll';
import { StickyFooterSummary } from './examples/StickyFooterSummary';

export const stickyFooterDoc: ComponentDoc = {
  slug: 'sticky-footer',
  folder: 'sticky-footer',
  name: 'StickyFooter',
  description:
    'Barra inferior para acciones de formularios y resumenes. Es un `HStack` posicionado de forma absoluta al fondo de su contenedor, con padding, separacion y el fondo del tema.',
  importStatement:
    "import { StickyFooter } from '@/components/ui/sticky-footer';",
  anatomy: ['<Box className="relative">', '  <StickyFooter />', '</Box>'].join(
    '\n',
  ),
  members: [
    {
      name: 'StickyFooter',
      propsType: 'StickyFooterProps',
      description:
        'Fila con `p-4 absolute bottom-0 left-0 right-0 w-full bg-background-0` y separacion `space="lg"` (`gap-4`). Acepta las props de `HStack`.',
      defaults: { space: "'lg'" },
      props: {
        className:
          'Se combina con las clases base; puede cambiar alineacion, fondo o bordes.',
        space:
          'Separacion entre acciones con la escala de `HStack` (`xs` = `gap-1` ... `4xl` = `gap-8`). Por defecto `lg` (`gap-4`); un `gap-*` en `className` prevalece.',
        reversed: 'Invierte el orden visual de las acciones.',
        responsive:
          'Con ventanas de menos de 640 px apila las acciones en columna.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div />' },
    { platform: 'Android / iOS', output: '<View />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No tiene rol ni nombre accesible; las acciones internas conservan los suyos.',
        'Al estar al final del codigo, sus acciones se leen y se enfocan despues del contenido.',
        'Verifica que el contenido no quede oculto detras del pie, tambien al hacer zoom o con texto grande.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No usa `position: sticky`: es absoluto y no reserva espacio. El contenedor debe ser `relative` y el contenido necesita padding inferior (por ejemplo `pb-24`).',
        'No gestiona insets del dispositivo ni el teclado.',
        '`FormLayout` ya compone su pie de acciones; no anides otro `StickyFooter` en el mismo formulario.',
      ],
    },
  ],
  examples: [
    {
      id: 'StickyFooterActions',
      title: 'Acciones de formulario',
      description:
        'Acciones alineadas a la derecha al fondo de un contenedor relativo.',
      Component: StickyFooterActions,
    },
    {
      id: 'StickyFooterSummary',
      title: 'Resumen',
      description: '`justify-between` separa el total de la accion principal.',
      Component: StickyFooterSummary,
    },
    {
      id: 'StickyFooterScroll',
      title: 'Sobre contenido desplazable',
      description:
        'El `paddingBottom` del contenido evita que el pie cubra los ultimos elementos.',
      Component: StickyFooterScroll,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#stickyfooter',
};
