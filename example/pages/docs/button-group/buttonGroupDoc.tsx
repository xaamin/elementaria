import { Button, type ButtonVariant } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ButtonGroupBasic } from './examples/ButtonGroupBasic';
import { ButtonGroupConditional } from './examples/ButtonGroupConditional';
import { ButtonGroupIcons } from './examples/ButtonGroupIcons';
import { ButtonGroupSegmented } from './examples/ButtonGroupSegmented';

const labels = ['Anterior', 'Hoy', 'Siguiente'];

type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

function buttonProps(values: ControlValues) {
  return {
    variant:
      values.variant === 'primary'
        ? undefined
        : (values.variant as ButtonVariant),
    size: values.size === 'md' ? undefined : String(values.size),
    outline: values.outline === true,
  };
}

export const buttonGroupDoc: ComponentDoc = {
  slug: 'button-group',
  folder: 'button-group',
  name: 'ButtonGroup',
  description:
    'Une varios `Button` en una fila continua: quita los radios interiores y el borde izquierdo duplicado de cada boton. No tiene apariencia propia; cada boton conserva su variante, tamano y accion.',
  importStatement:
    "import { ButtonGroup } from '@/components/ui/button-group';",
  anatomy: [
    '<ButtonGroup>',
    '  <Button />',
    '  <Button />',
    '</ButtonGroup>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'variant',
        options: ['light', 'primary', 'secondary', 'dark'],
        default: 'light',
      },
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'outline', default: false },
    ],
    render: (values) => {
      const { variant, size, outline } = buttonProps(values);

      return (
        <ButtonGroup>
          {labels.map((label) => (
            <Button
              key={label}
              variant={variant}
              size={size as Size | undefined}
              outline={outline}
            >
              {label}
            </Button>
          ))}
        </ButtonGroup>
      );
    },
    code: (values) =>
      exampleSource(
        [
          "import { Button } from '@/components/ui/button';",
          "import { ButtonGroup } from '@/components/ui/button-group';",
        ],
        jsxElement(
          'ButtonGroup',
          {},
          labels
            .map((label) => jsxElement('Button', buttonProps(values), label))
            .join('\n'),
        ),
      ),
  },
  members: [
    {
      name: 'ButtonGroup',
      propsType: 'ButtonGroupProps',
      description:
        'Fila (`HStack`) que clona cada hijo valido y agrega a su `className` las clases que eliminan las esquinas interiores y el borde izquierdo de los botones siguientes.',
      props: {
        children:
          'Botones del grupo como hijos directos. Los hijos que no son elementos React (`false`, `null`, texto) se descartan, por lo que los botones condicionales ocultos no alteran los extremos.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div class="flex flex-row" />' },
    { platform: 'Android / iOS', output: '<View />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El contenedor no declara rol ni nombre accesible: cada boton se anuncia por separado con su rol `button` y su texto.',
        'Solo acepta `children`; `aria-label`, `role` u otras props del contenedor no se reenvian.',
        'En botones solo con icono declara `accessibilityLabel` en cada `Button`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No acepta variantes, tamanos, callbacks ni `ref`: configura cada `Button` directamente.',
        'Solo el primero y el ultimo hijo valido conservan sus esquinas exteriores; las clases se agregan con `!` y prevalecen sobre las del boton.',
        'No gestiona seleccion: para un control segmentado, calcula la variante de cada boton desde el estado del consumidor.',
        'Envolver un boton en otro componente (por ejemplo un `Tooltip`) aplica las clases al envoltorio, no al boton.',
      ],
    },
  ],
  examples: [
    {
      id: 'ButtonGroupBasic',
      title: 'Grupo basico',
      description: 'Tres acciones relacionadas en una sola fila.',
      Component: ButtonGroupBasic,
    },
    {
      id: 'ButtonGroupSegmented',
      title: 'Control segmentado',
      description:
        'La variante de cada boton se calcula a partir del estado del consumidor.',
      Component: ButtonGroupSegmented,
    },
    {
      id: 'ButtonGroupIcons',
      title: 'Solo iconos',
      description:
        'Botones `icon` de tamano `xs`; cada uno declara `accessibilityLabel`.',
      Component: ButtonGroupIcons,
    },
    {
      id: 'ButtonGroupConditional',
      title: 'Boton condicional',
      description:
        'Al ocultar un boton, los extremos se recalculan sobre los hijos visibles.',
      Component: ButtonGroupConditional,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#buttongroup',
};
