import type { ToastShowOptions } from '@/components/ui/toast';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ToastPlayground } from './ToastPlayground';
import { ToastBasic } from './examples/ToastBasic';
import { ToastOutline } from './examples/ToastOutline';
import { ToastPersistent } from './examples/ToastPersistent';
import { ToastPlacements } from './examples/ToastPlacements';
import { ToastVariants } from './examples/ToastVariants';

const variants = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
] as const;

const placements = [
  'top',
  'top left',
  'top right',
  'bottom',
  'bottom left',
  'bottom right',
] as const;

function duration(values: ControlValues) {
  if (values.duration === 'null') {
    return null;
  }

  return Number(values.duration);
}

function toastCode(values: ControlValues) {
  const title = String(values.title);

  const description = String(values.description);

  const children = [
    title ? jsxElement('Toast.Title', {}, title) : '',
    description ? jsxElement('Toast.Description', {}, description) : '',
  ]
    .filter(Boolean)
    .join('\n');

  const toast = jsxElement(
    'Toast',
    {
      nativeID: { expression: '`toast-${id}`' },
      variant: String(values.variant),
      outline: values.outline === true,
    },
    children,
    6,
  );

  const options = [
    values.placement === 'bottom'
      ? ''
      : `    placement: '${values.placement}',`,
    values.duration === '5000' ? '' : `    duration: ${values.duration},`,
  ].filter(Boolean);

  const body = [
    'const { show } = useToast();',
    '',
    'const notify = () => {',
    '  show({',
    ...options,
    '    render: ({ id }) => (',
    toast,
    '    ),',
    '  });',
    '};',
  ].join('\n');

  return exampleSource(
    [
      "import { Button } from '@/components/ui/button';",
      "import { Toast, useToast } from '@/components/ui/toast';",
    ],
    jsxElement(
      'Button',
      { size: 'sm', onPress: { expression: 'notify' } },
      'Mostrar toast',
    ),
    { body },
  );
}

export const toastDoc: ComponentDoc = {
  slug: 'toast',
  folder: 'toast',
  name: 'Toast',
  description:
    'Notificacion transitoria que se abre con `useToast().show` y se apila en una esquina de la pantalla. `variant` y `outline` aplican la paleta de la aplicacion; `Toast.Title` y `Toast.Description` heredan el color.',
  importStatement: "import { Toast, useToast } from '@/components/ui/toast';",
  anatomy: [
    'const { show, close, closeAll, isActive } = useToast();',
    '',
    'show({',
    '  render: ({ id }) => (',
    '    <Toast>',
    '      <Toast.Title />',
    '      <Toast.Description />',
    '    </Toast>',
    '  ),',
    '});',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'variant',
        options: variants,
        default: 'success',
      },
      { type: 'boolean', name: 'outline', default: false },
      {
        type: 'select',
        name: 'placement',
        options: placements,
        default: 'bottom',
      },
      {
        type: 'select',
        name: 'duration',
        options: ['5000', '3000', '10000', 'null'],
        default: '5000',
      },
      { type: 'text', name: 'title', default: 'Cambios guardados' },
      {
        type: 'text',
        name: 'description',
        default: 'La factura se envio al cliente.',
      },
    ],
    render: (values) => (
      <ToastPlayground
        variant={values.variant as (typeof variants)[number]}
        outline={values.outline === true}
        placement={values.placement as ToastShowOptions['placement']}
        duration={duration(values)}
        title={String(values.title)}
        description={String(values.description)}
      />
    ),
    code: toastCode,
  },
  members: [
    {
      name: 'useToast',
      propsType: 'ToastController',
      description:
        'Hook de Gluestack (`createToastHook`) que devuelve el controlador de toasts. Requiere el `ToastProvider` que compone `UIThemeProvider`.',
      props: {
        show: 'Muestra un toast con `ToastShowOptions` y devuelve su `id`.',
        close: 'Cierra el toast con ese `id`.',
        closeAll: 'Cierra todos los toasts visibles.',
        isActive: 'Indica si el toast con ese `id` sigue visible.',
      },
    },
    {
      name: 'show(options)',
      propsType: 'ToastShowOptions',
      description: 'Opciones de `show`.',
      defaults: {
        placement: "'bottom'",
        duration: '5000',
        id: 'consecutivo',
      },
      props: {
        render:
          'Funcion que recibe `{ id }` y devuelve el `Toast`. Usa el `id` para cerrarlo desde dentro.',
        placement:
          'Esquina o borde: `top`, `top left`, `top right`, `bottom`, `bottom left`, `bottom right`.',
        duration: 'Milisegundos visibles; `null` lo mantiene hasta `close`.',
        id: 'Identificador propio. Un `show` con un `id` existente reemplaza ese toast.',
        onCloseComplete: 'Callback al terminar de cerrarse.',
        avoidKeyboard:
          'Ajusta la posicion de los toasts inferiores al teclado abierto.',
        containerStyle: 'Estilo del contenedor del toast.',
      },
    },
    {
      name: 'Toast',
      propsType: 'ToastProps',
      description:
        'Raiz animada (entra deslizandose desde arriba). Traduce `variant` al `action` de Gluestack y `outline` a su `variant`, y comparte con el titulo y la descripcion el color correspondiente.',
      defaults: { variant: "- (paleta 'muted')", outline: 'false' },
      props: {
        variant:
          'Color: `success`, `danger` (rojo), `warning` e `info` tienen fondo propio; `primary`, `secondary`, `dark`, `light` o sin valor usan el toast claro de la plantilla.',
        outline:
          'Borde con fondo `background-0`; el titulo conserva el color de la variante.',
        context:
          'Contexto de estilo interno de Gluestack; no lo uses, la raiz lo calcula.',
      },
    },
    {
      name: 'Toast.Title',
      propsType: 'ToastTitleProps',
      description:
        'Titulo con el color de la variante. Se anuncia a la tecnologia asistiva al montarse.',
      defaults: { size: "'md'" },
      props: {
        size: 'Tamano de la tipografia (`2xs` a `6xl`).',
        bold: 'Declarada, pero la plantilla solo aplica `size`; usa `className="font-medium"`.',
        underline: 'Declarada sin efecto; usa `className`.',
        isTruncated: 'Declarada sin efecto; usa `numberOfLines`.',
        strikeThrough: 'Declarada sin efecto; usa `className`.',
      },
    },
    {
      name: 'Toast.Description',
      propsType: 'ToastDescriptionProps',
      description: 'Texto secundario con el color de la variante.',
      defaults: { size: "'md'" },
      props: {
        size: 'Tamano de la tipografia (`2xs` a `6xl`).',
        bold: 'Declarada, pero la plantilla solo aplica `size`; usa `className="font-medium"`.',
        underline: 'Declarada sin efecto; usa `className`.',
        isTruncated: 'Declarada sin efecto; usa `numberOfLines`.',
        strikeThrough: 'Declarada sin efecto; usa `className`.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div> dentro de una capa con position: fixed; titulo con role="alert" y aria-live="assertive"',
    },
    {
      platform: 'Android / iOS',
      output:
        '<Animated.View> en el overlay de Gluestack; titulo con role="alert" y AccessibilityInfo.announceForAccessibility',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        '`Toast.Title` tiene rol `alert` y `aria-live="assertive"`; en Android / iOS ademas se anuncia con `AccessibilityInfo`. Usa un titulo corto y legible.',
        'El toast desaparece solo: no dejes en el informacion o acciones indispensables. Para acciones usa `duration: null` y un boton de cierre.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Solo funciona bajo `UIThemeProvider`, que compone el `ToastProvider` de Gluestack; ya envuelve la aplicacion, no montes otro por cada uso.',
        'Notifica el exito despues de confirmar la operacion, no al pulsar el boton.',
        'No sustituyas con un toast el detalle persistente de un error que el usuario debe corregir; usa `Alert`, `ResponseError` o `FormLayout.error`.',
        'La raiz no admite `action`: usa `variant`.',
      ],
    },
  ],
  examples: [
    {
      id: 'ToastBasic',
      title: 'Basico',
      description: 'Sin `variant` se muestra el toast claro de la plantilla.',
      Component: ToastBasic,
    },
    {
      id: 'ToastVariants',
      title: 'Variantes',
      description: 'Colores con fondo propio en la presentacion solida.',
      Component: ToastVariants,
    },
    {
      id: 'ToastOutline',
      title: 'Outline',
      description: '`outline` usa borde y fondo neutro.',
      Component: ToastOutline,
    },
    {
      id: 'ToastPlacements',
      title: 'Posicion',
      description: '`placement` en las opciones de `show`.',
      Component: ToastPlacements,
    },
    {
      id: 'ToastPersistent',
      title: 'Persistente con cierre',
      description:
        '`duration: null` lo mantiene visible; `close(id)` y `closeAll()` lo cierran.',
      Component: ToastPersistent,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#toast-y-usetoast',
};
