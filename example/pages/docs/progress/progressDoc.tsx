import { Progress } from '@/components/ui/progress';
import type { ProgressSize } from '@/components/ui/progress';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ProgressColors } from './examples/ProgressColors';
import { ProgressSizes } from './examples/ProgressSizes';
import { ProgressVertical } from './examples/ProgressVertical';
import { ProgressWithLabel } from './examples/ProgressWithLabel';

function playgroundProps(values: ControlValues) {
  const size = String(values.size);

  return {
    value: Number(values.value) || 0,
    size: size === 'md' ? undefined : (size as ProgressSize),
  };
}

export const progressDoc: ComponentDoc = {
  slug: 'progress',
  folder: 'progress',
  name: 'Progress',
  description:
    'Barra de progreso determinada: cuanto se lleva de un valor entre `min` y `max`, como el consumo de un limite o la carga de un archivo. Usa el color `primary` del tema.',
  importStatement: "import { Progress } from '@/components/ui/progress';",
  anatomy:
    '<Progress value={40}>Etiqueta</Progress>\n<Progress value={40} aria-label="Etiqueta">\n  <Progress.FilledTrack />\n</Progress>',
  playground: {
    controls: [
      { type: 'text', name: 'value', default: '40' },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      { type: 'text', name: 'children', default: 'Carga del archivo' },
    ],
    render: (values) => {
      const { value, size } = playgroundProps(values);

      const label = String(values.children) || 'Progreso';

      return (
        <VStack className="w-72">
          <Progress
            value={value}
            size={size}
          >
            {label}
          </Progress>
        </VStack>
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Progress } from '@/components/ui/progress';"],
        jsxElement(
          'Progress',
          {
            value: { expression: String(playgroundProps(values).value) },
            size: playgroundProps(values).size,
          },
          String(values.children) || 'Progreso',
        ),
      ),
  },
  members: [
    {
      name: 'Progress',
      propsType: 'ProgressProps',
      description:
        'La barra sobre `View`, con la primitiva de Gluestack. Acepta las props de `View` y `className` para la pista.',
      defaults: {
        min: '0',
        max: '100',
        orientation: "'horizontal'",
        size: "'md'",
      },
      props: {
        value:
          'Valor actual. Por debajo de `min` la barra queda vacia y desde `max` llena.',
        size: 'Grosor: `sm` (`h-1`), `md` (`h-2`) o `lg` (`h-3`); en vertical, el ancho.',
        children:
          'Un texto se muestra sobre la barra y la nombra. Otro nodo reemplaza el relleno por defecto dentro de la pista, por ejemplo un `Progress.FilledTrack` con otro color.',
        filledTrackClassName: 'Clases del relleno por defecto, como su color.',
        containerClassName:
          'Clases de la columna que agrupa la etiqueta y la barra; solo existe con un texto en `children`.',
      },
    },
    {
      name: 'Progress.FilledTrack',
      propsType: 'ProgressFilledTrackProps',
      description:
        'El relleno: su largo sale del valor de `Progress`. Acepta las props de `View` y `className`.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div role="progressbar" aria-valuenow="40" tabindex="-1"><div style="width: 40%" /></div>',
    },
    {
      platform: 'Android / iOS',
      output: '<View role="progressbar"><View /></View>',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia como `progressbar` con `aria-valuemin`, `aria-valuemax` y `aria-valuenow` en porcentaje.',
        'Su nombre accesible es `aria-label`, despues `accessibilityLabel` y por ultimo el texto de `children`. Sin texto visible, declara `aria-label`.',
        'No recibe el foco con el tabulador: la primitiva usa `tabIndex={1}` y aqui se reemplaza por `-1`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'El porcentaje es `(value - min) / (max - min)`, redondeado, y queda entre 0 y 100.',
        'La pista usa `bg-primary/20` y el relleno `bg-primary`; `className` y `filledTrackClassName` los cambian, como `bg-error-500` al agotarse un limite.',
        'En vertical el relleno crece de abajo hacia arriba y el padre necesita una altura definida.',
        'Para una espera sin valor conocido usa `Spinner`.',
      ],
    },
  ],
  examples: [
    {
      id: 'ProgressWithLabel',
      title: 'Con etiqueta',
      description:
        'Un texto en `children` se muestra sobre la barra y la nombra.',
      Component: ProgressWithLabel,
    },
    {
      id: 'ProgressSizes',
      title: 'Tamanos',
      description: '`sm`, `md` (por defecto) y `lg`.',
      Component: ProgressSizes,
    },
    {
      id: 'ProgressColors',
      title: 'Colores',
      description:
        '`filledTrackClassName` o un `Progress.FilledTrack` propio cambian el relleno.',
      Component: ProgressColors,
    },
    {
      id: 'ProgressVertical',
      title: 'Vertical',
      description: '`orientation="vertical"` dentro de una fila con altura.',
      Component: ProgressVertical,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#progress',
};
