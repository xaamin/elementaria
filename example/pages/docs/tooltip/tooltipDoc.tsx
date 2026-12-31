import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip, type TooltipProps } from '@/components/ui/tooltip';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { TooltipBasic } from './examples/TooltipBasic';
import { TooltipControlled } from './examples/TooltipControlled';
import { TooltipCustomContent } from './examples/TooltipCustomContent';
import { TooltipIconTrigger } from './examples/TooltipIconTrigger';
import { TooltipPlacements } from './examples/TooltipPlacements';

const placements = [
  'top',
  'bottom',
  'left',
  'right',
  'top left',
  'top right',
  'bottom left',
  'bottom right',
  'right top',
  'right bottom',
  'left top',
  'left bottom',
] as const;

const triggerClassName = 'rounded border border-outline-300 px-3 py-2';

const triggerExpression = [
  '(triggerProps) => (',
  '    <Pressable',
  '      {...triggerProps}',
  '      accessibilityRole="button"',
  `      className="${triggerClassName}"`,
  '    >',
  '      <Text>Ayuda</Text>',
  '    </Pressable>',
  '  )',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    placement:
      values.placement === 'bottom'
        ? undefined
        : (String(values.placement) as TooltipProps['placement']),
    openDelay:
      values.openDelay === '350' ? undefined : Number(values.openDelay),
    closeOnClick: values.closeOnClick === true ? undefined : false,
    isDisabled: values.isDisabled === true,
    hasArrow: values.hasArrow === true,
  };
}

export const tooltipDoc: ComponentDoc = {
  slug: 'tooltip',
  folder: 'tooltip',
  name: 'Tooltip',
  description:
    'Ayuda breve anclada a un elemento. Se abre al pasar el cursor, al enfocar con teclado o con pulsacion larga, y se posiciona en un overlay junto al disparador que devuelve `trigger`.',
  importStatement: "import { Tooltip } from '@/components/ui/tooltip';",
  anatomy: [
    '<Tooltip trigger={(triggerProps) => <Pressable {...triggerProps} />}>',
    '  <Tooltip.Content>',
    '    <Tooltip.Text />',
    '  </Tooltip.Content>',
    '</Tooltip>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'placement',
        options: placements,
        default: 'bottom',
      },
      {
        type: 'select',
        name: 'openDelay',
        options: ['350', '0', '1000'],
        default: '350',
      },
      { type: 'boolean', name: 'closeOnClick', default: true },
      { type: 'boolean', name: 'isDisabled', default: false },
      { type: 'boolean', name: 'hasArrow', default: false },
      {
        type: 'text',
        name: 'children',
        default: 'Descripcion breve del campo.',
      },
    ],
    render: (values) => (
      <Tooltip
        {...playgroundProps(values)}
        trigger={(triggerProps) => (
          <Pressable
            {...triggerProps}
            accessibilityRole="button"
            className={triggerClassName}
          >
            <Text>Ayuda</Text>
          </Pressable>
        )}
      >
        <Tooltip.Content>{String(values.children) || 'Ayuda'}</Tooltip.Content>
      </Tooltip>
    ),
    code: (values) => {
      const { openDelay, closeOnClick, ...props } = playgroundProps(values);

      return exampleSource(
        [
          "import { Pressable } from '@/components/ui/pressable';",
          "import { Text } from '@/components/ui/text';",
          "import { Tooltip } from '@/components/ui/tooltip';",
        ],
        jsxElement(
          'Tooltip',
          {
            ...props,
            openDelay:
              openDelay === undefined
                ? undefined
                : { expression: String(openDelay) },
            closeOnClick:
              closeOnClick === undefined ? undefined : { expression: 'false' },
            trigger: { expression: triggerExpression },
          },
          jsxElement('Tooltip.Content', {}, String(values.children) || 'Ayuda'),
        ),
      );
    },
  },
  members: [
    {
      name: 'Tooltip',
      propsType: 'TooltipProps',
      description:
        'Raiz de Gluestack. Inyecta en `trigger` los eventos y la referencia que abren y cierran el tooltip, y renderiza `children` en un overlay posicionado. Informa `onOpen` y `onClose` una sola vez por transicion.',
      defaults: {
        placement: "'bottom'",
        openDelay: '350',
        closeDelay: '0',
        closeOnClick: 'true',
        defaultIsOpen: 'false',
        offset: '10',
        shouldFlip: 'true',
        shouldOverlapWithTrigger: 'false',
        hasArrow: 'false',
        arrowSize: '12',
      },
      props: {
        trigger:
          'Obligatoria. Recibe `(triggerProps, { open })` y devuelve el disparador. Esparce `triggerProps` (ref, foco, hover, pulsacion y `aria-describedby`) en un elemento interactivo.',
        children: 'Contenido del tooltip, normalmente `Tooltip.Content`.',
        placement:
          'Posicion respecto al disparador. Con `shouldFlip` se invierte si no cabe.',
        isOpen: 'Apertura controlada.',
        defaultIsOpen: 'Apertura inicial no controlada.',
        isDisabled: 'Impide que se abra.',
        onOpen: 'Callback al abrirse.',
        onClose: 'Callback al cerrarse.',
        openDelay: 'Milisegundos antes de abrir al pasar el cursor o enfocar.',
        closeDelay: 'Milisegundos antes de cerrar al salir o perder el foco.',
        closeOnClick: 'Cierra el tooltip al pulsar el disparador.',
        offset: 'Distancia en pixeles entre el disparador y el contenido.',
        crossOffset: 'Desplazamiento en el eje perpendicular a `placement`.',
        shouldFlip: 'Invierte la posicion si no hay espacio.',
        shouldOverlapWithTrigger:
          'Permite que el contenido se superponga al disparador.',
        hasArrow:
          'Dibuja en `Tooltip.Content` una flecha decorativa hacia el disparador segun `placement`, con el color del contenido (`background-900`).',
        arrowSize:
          'Ancho en pixeles de la base de la flecha; sobresale la mitad, que debe caber en `offset`.',
        context: 'Contexto de estilo interno de Gluestack; no lo uses.',
      },
    },
    {
      name: 'Tooltip.Content',
      propsType: 'TooltipContentProps',
      description:
        'Caja animada oscura con `rounded-md bg-background-900 px-3 py-1.5 shadow-md` y texto claro `sm`. Un string se envuelve en `Tooltip.Text`; los elementos se conservan.',
    },
    {
      name: 'Tooltip.Text',
      propsType: 'TooltipTextProps',
      description:
        'Texto del tooltip (`text-xs`). Solo es necesario para contenido compuesto.',
      props: {
        size: 'Tamano de la tipografia de la plantilla (`2xs` a `6xl`).',
        bold: 'Declarada, pero solo `size` se traduce a clases; usa `className="font-medium"`.',
        underline: 'Declarada sin efecto; usa `className`.',
        italic: 'Declarada sin efecto; usa `className`.',
        isTruncated: 'Declarada sin efecto; usa `numberOfLines`.',
        strikeThrough: 'Declarada sin efecto; usa `className`.',
        highlight: 'Declarada sin efecto; usa `className`.',
        sub: 'Declarada sin efecto; usa `className`.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        'disparador + <div role="tooltip"> en el overlay; el disparador recibe aria-describedby mientras esta abierto',
    },
    {
      platform: 'Android / iOS',
      output: 'disparador + <View> animado en el overlay, sin rol',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'En web el contenido tiene rol `tooltip` y describe al disparador mediante `aria-describedby` mientras esta abierto.',
        'Teclado (web): enfocar el disparador con `Tab` lo abre, perder el foco lo cierra y `Escape` lo descarta.',
        'Un disparador solo con icono necesita `accessibilityLabel`; el tooltip describe, no nombra.',
        'La flecha es decorativa y esta oculta a los lectores de pantalla.',
        'En Android / iOS no hay hover: se abre con pulsacion larga y se cierra al soltar. No dejes informacion indispensable solo en un tooltip.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        '`triggerProps` define `onPress`, `onPressOut`, `onFocus`, `onBlur`, `onMouseEnter` y `onMouseLeave`. Las props declaradas despues de esparcir `triggerProps` reemplazan esos eventos y el tooltip deja de responder a ellos.',
        'Requiere el `OverlayProvider` que compone `UIThemeProvider`, ya presente en la raiz de la aplicacion.',
        'Un tooltip no es un dialogo: no coloques campos ni acciones dentro.',
        'La flecha de `hasArrow` sigue el `placement` pedido: la primitiva no expone la posicion final, asi que si `shouldFlip` invierte el lado apunta al lado contrario. Usa `shouldFlip={false}` si importa.',
        'La flecha toma el fondo por defecto del contenido; si cambias su fondo con `className`, no lo sigue.',
      ],
    },
  ],
  examples: [
    {
      id: 'TooltipBasic',
      title: 'Basico',
      description: 'Un `Pressable` como disparador y un texto como contenido.',
      Component: TooltipBasic,
    },
    {
      id: 'TooltipPlacements',
      title: 'Posicion',
      description:
        '`placement` coloca el contenido alrededor del disparador; `hasArrow` dibuja la flecha que apunta a el.',
      Component: TooltipPlacements,
    },
    {
      id: 'TooltipIconTrigger',
      title: 'Disparador con icono',
      description: 'El icono necesita `accessibilityLabel` como nombre.',
      Component: TooltipIconTrigger,
    },
    {
      id: 'TooltipCustomContent',
      title: 'Contenido compuesto',
      description: 'Varios `Tooltip.Text` con clases propias.',
      Component: TooltipCustomContent,
    },
    {
      id: 'TooltipControlled',
      title: 'Controlado',
      description:
        '`isOpen` abre y cierra el tooltip desde el estado del padre.',
      Component: TooltipControlled,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#tooltip',
};
