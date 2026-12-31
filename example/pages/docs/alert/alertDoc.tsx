import { Alert } from '@/components/ui/alert';
import type { AlertProps } from '@/components/ui/alert';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { AlertComposed } from './examples/AlertComposed';
import { AlertDismiss } from './examples/AlertDismiss';
import { AlertOutline } from './examples/AlertOutline';
import { AlertVariants } from './examples/AlertVariants';
import { AlertWithTitle } from './examples/AlertWithTitle';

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

function playgroundProps(values: ControlValues) {
  return {
    variant: String(values.variant) as AlertProps['variant'],
    outline: values.outline === true,
    dismissible: values.dismissible === true,
    title: String(values.title) || undefined,
    description: String(values.description) || undefined,
  };
}

export const alertDoc: ComponentDoc = {
  slug: 'alert',
  folder: 'alert',
  name: 'Alert',
  description:
    'Mensaje persistente dentro del contenido: avisos, advertencias y errores que el usuario debe leer. Traduce `variant` y `outline` a la paleta de la aplicacion y envuelve en texto con color los hijos y la descripcion que sean strings.',
  importStatement: "import { Alert } from '@/components/ui/alert';",
  anatomy: [
    '<Alert>',
    '  <Alert.Heading />',
    '  <Alert.Description />',
    '</Alert>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'variant',
        options: variants,
        default: 'info',
      },
      { type: 'boolean', name: 'outline', default: false },
      { type: 'boolean', name: 'dismissible', default: false },
      { type: 'text', name: 'title', default: 'Atencion' },
      {
        type: 'text',
        name: 'children',
        default: 'Revisa los datos antes de continuar.',
      },
      { type: 'text', name: 'description', default: '' },
    ],
    render: (values) => (
      <VStack className="w-full">
        <Alert {...playgroundProps(values)}>
          {String(values.children) || undefined}
        </Alert>
      </VStack>
    ),
    code: (values) =>
      exampleSource(
        ["import { Alert } from '@/components/ui/alert';"],
        jsxElement('Alert', playgroundProps(values), String(values.children)),
      ),
  },
  members: [
    {
      name: 'Alert',
      propsType: 'AlertProps',
      description:
        'Raiz con rol `alert`. Calcula fondo, borde y color del texto segun `variant` y `outline`, y apila titulo, hijos y descripcion dentro de un contenedor con `p-4`.',
      defaults: { variant: "- (paleta 'muted')" },
      props: {
        children:
          'Contenido principal. Un string se envuelve en texto con el color de la variante; JSX se conserva tal cual, sin color heredado.',
        title:
          'Encabezado opcional que se renderiza como `Alert.Heading` antes de los hijos.',
        description:
          'Texto secundario despues de los hijos, dentro de `Alert.Description`. Un string toma el color de la variante; JSX se conserva.',
        variant:
          'Color: `primary`, `secondary`, `success`, `warning`, `info` y `danger` (rojo) tienen paleta propia; `light` y `dark` son superficies fijas que no cambian con el modo oscuro. Cualquier otro valor usa la paleta neutra `muted`.',
        outline:
          'Borde `outline-100` con fondo `background-0` en lugar del fondo de color. El texto conserva el color de la variante.',
        show: 'Solo `false` oculta la alerta (devuelve `null`). No hay estado interno: el consumidor controla la visibilidad.',
        className:
          'Clases de la raiz; se combinan con las calculadas y con `mb-3` mediante `twMerge`.',
        dismissible:
          'Agrega a la derecha un boton de cierre con icono y nombre accesible `closeAlert` de `useElementariaLang` («Close notice» por defecto). No oculta la alerta por si mismo.',
        onClose:
          'Se llama con el evento al pulsar el boton de cierre de `dismissible`. Para ocultar la alerta, pon `show` en `false` dentro del callback.',
      },
    },
    {
      name: 'Alert.Heading',
      propsType: 'AlertHeadingProps',
      description:
        'Titulo basado en `Heading` (`size="md"`) con `mb-2`. Solo acepta `children` y `className`; no toma el color de la variante.',
      props: {
        children: 'Texto del titulo.',
        className: 'Clases adicionales; se combinan con `mb-2`.',
      },
    },
    {
      name: 'Alert.Description',
      propsType: 'AlertDescriptionProps',
      description:
        'Contenedor vertical (`VStack`) con `mb-2` para el texto secundario. No envuelve sus hijos en texto: usa `Text` dentro.',
      props: {
        children: 'Contenido de la descripcion.',
        className: 'Clases adicionales; se combinan con `mb-2`.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div role="alert" />' },
    { platform: 'Android / iOS', output: '<View role="alert" />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La raiz se anuncia con rol `alert`; el titulo es un encabezado.',
        'En Android / iOS, si los hijos son un string (o no hay hijos) y no es `dismissible`, la alerta es un unico elemento accesible y se anuncia completa. Con hijos JSX o con `dismissible` cada elemento sigue siendo accesible por separado, de modo que los botones se pueden enfocar.',
        'El boton de cierre de `dismissible` solo tiene icono; su nombre accesible es `closeAlert` de `useElementariaLang`.',
        'El color no es la unica senal: describe el problema en el texto o en `title`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Con `dismissible` muestra un boton de cierre que llama `onClose`; la visibilidad sigue controlada por `show`, sin estado interno.',
        'Agrega `mb-3` a la raiz; sobrescribelo con `className` (por ejemplo `mb-0`) si el contenedor ya define el espaciado.',
        'Para errores HTTP de un formulario usa `FormLayout.error` o `ResponseError`; para avisos transitorios, `Toast`.',
      ],
    },
  ],
  examples: [
    {
      id: 'AlertVariants',
      title: 'Variantes',
      description: 'Colores disponibles con la presentacion solida.',
      Component: AlertVariants,
    },
    {
      id: 'AlertOutline',
      title: 'Outline',
      description: '`outline` cambia el fondo de color por un borde.',
      Component: AlertOutline,
    },
    {
      id: 'AlertWithTitle',
      title: 'Titulo y descripcion',
      description: '`title` y `description` completan el mensaje principal.',
      Component: AlertWithTitle,
    },
    {
      id: 'AlertComposed',
      title: 'Contenido compuesto',
      description:
        'Composicion con `Alert.Heading`, `Alert.Description` y una accion.',
      Component: AlertComposed,
    },
    {
      id: 'AlertDismiss',
      title: 'Descartar',
      description:
        '`dismissible` muestra el boton de cierre y `onClose` pone `show` en `false`; tambien puede cerrarse con una accion propia.',
      Component: AlertDismiss,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#alert',
};
