import { Spinner } from '@/components/ui/spinner';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { SpinnerColors } from './examples/SpinnerColors';
import { SpinnerSizes } from './examples/SpinnerSizes';
import { SpinnerToggle } from './examples/SpinnerToggle';
import { SpinnerWithLabel } from './examples/SpinnerWithLabel';

function playgroundProps(values: ControlValues) {
  const label = String(values['aria-label']);

  return {
    size: values.size === 'small' ? undefined : 'large',
    color: String(values.color) || undefined,
    'aria-label': label && label !== 'loading' ? label : undefined,
  };
}

export const spinnerDoc: ComponentDoc = {
  slug: 'spinner',
  folder: 'spinner',
  name: 'Spinner',
  description:
    'Indicador de actividad indeterminada para cargas breves dentro del flujo. Es el `ActivityIndicator` de React Native con soporte de clases y un nombre accesible por defecto.',
  importStatement: "import { Spinner } from '@/components/ui/spinner';",
  anatomy: '<Spinner />',
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['small', 'large'],
        default: 'small',
      },
      { type: 'text', name: 'color', default: '' },
      { type: 'text', name: 'aria-label', default: 'loading' },
    ],
    render: (values) => {
      const { size, color, 'aria-label': label } = playgroundProps(values);

      return (
        <Spinner
          size={size as 'large' | undefined}
          color={color}
          aria-label={label}
        />
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Spinner } from '@/components/ui/spinner';"],
        jsxElement('Spinner', playgroundProps(values)),
      ),
  },
  members: [
    {
      name: 'Spinner',
      propsType: 'SpinnerProps',
      description:
        'Acepta las props de `ActivityIndicator`: `size` (`small`, `large` o un numero), `color`, `animating` y `hidesWhenStopped`, ademas de `className` y las props de accesibilidad.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div role="progressbar" aria-label="loading"> con un <svg> animado (react-native-web)',
    },
    { platform: 'Android / iOS', output: '<ActivityIndicator />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia como barra de progreso (`progressbar`) con el nombre `loading`. Declara `aria-label` en espanol y especifico del contexto, por ejemplo `Cargando facturas`.',
        'No recibe el foco: usa `focusable={false}` por defecto.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Los tamanos son `small` y `large` de `ActivityIndicator`, no `sm`/`md` como en otros controles. Un tamano numerico solo se respeta en Android y web.',
        'Sin `color` usa el color de la plataforma (azul `#1976D2` en web). `color` acepta cualquier color de React Native.',
        'Con `animating={false}` se oculta, porque `hidesWhenStopped` es `true` por defecto.',
        'Para bloquear una accion mientras carga usa `indeterminate` en `Button`; para cargas de pantalla completa, `Loading`.',
      ],
    },
  ],
  examples: [
    {
      id: 'SpinnerSizes',
      title: 'Tamanos',
      description: '`small` (por defecto) y `large`.',
      Component: SpinnerSizes,
    },
    {
      id: 'SpinnerColors',
      title: 'Color',
      description: '`color` cambia el color del indicador.',
      Component: SpinnerColors,
    },
    {
      id: 'SpinnerWithLabel',
      title: 'Con texto',
      description:
        'Texto visible junto al spinner y un `aria-label` que describe la carga.',
      Component: SpinnerWithLabel,
    },
    {
      id: 'SpinnerToggle',
      title: 'Detener la animacion',
      description: '`animating={false}` detiene y oculta el indicador.',
      Component: SpinnerToggle,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#loading-y-spinner',
};
