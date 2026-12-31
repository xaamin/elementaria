import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { SwitchPlayground } from './SwitchPlayground';
import { SwitchBasic } from './examples/SwitchBasic';
import { SwitchDisabled } from './examples/SwitchDisabled';
import { SwitchLabelPosition } from './examples/SwitchLabelPosition';
import { SwitchSizes } from './examples/SwitchSizes';

type SwitchSize = 'sm' | 'md' | 'lg';

function playgroundProps(values: ControlValues) {
  return {
    label: String(values.label) || undefined,
    labelPosition:
      values.labelPosition === 'left'
        ? undefined
        : String(values.labelPosition),
    size: values.size === 'md' ? undefined : String(values.size),
    disabled: values.disabled === true,
  };
}

export const switchDoc: ComponentDoc = {
  slug: 'switch',
  folder: 'switch',
  name: 'Switch',
  description:
    'Interruptor booleano para ajustes que se aplican de inmediato. Usa el `Switch` de React Native y agrega una etiqueta opcional a la izquierda o a la derecha.',
  importStatement: "import { Switch } from '@/components/ui/switch';",
  anatomy: [
    '<Switch',
    '  label="..."',
    '  value={enabled}',
    '  onChange={() => setEnabled((value) => !value)}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'label', default: 'Notificaciones' },
      {
        type: 'select',
        name: 'labelPosition',
        options: ['left', 'right'],
        default: 'left',
      },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      { type: 'boolean', name: 'disabled', default: false },
    ],
    render: (values) => {
      const { labelPosition, size, ...props } = playgroundProps(values);

      return (
        <SwitchPlayground
          {...props}
          labelPosition={labelPosition === 'right' ? 'right' : 'left'}
          size={size as SwitchSize | undefined}
        />
      );
    },
    code: (values) =>
      exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { Switch } from '@/components/ui/switch';",
        ],
        jsxElement('Switch', {
          ...playgroundProps(values),
          value: { expression: 'enabled' },
          onChange: { expression: '() => setEnabled((value) => !value)' },
        }),
        { body: 'const [enabled, setEnabled] = useState(false);' },
      ),
  },
  members: [
    {
      name: 'Switch',
      propsType: 'SwitchProps',
      description:
        'Fila `HStack` con la etiqueta y el interruptor. `value` es obligatorio: el componente siempre es controlado.',
      defaults: { size: "'md'" },
      props: {
        value: 'Estado encendido/apagado controlado.',
        onChange:
          'Se llama sin argumentos cada vez que el usuario lo alterna; calcula el siguiente valor a partir del actual.',
        label:
          'Etiqueta visible; si no hay `accessibilityLabel`, nombra el interruptor.',
        labelPosition: 'Lado de la etiqueta: `left` o `right`.',
        size: 'Escala del interruptor: sm 75 %, md 100 %, lg 125 %. `xl` se acepta pero no tiene estilo propio.',
        disabled: 'Deshabilita el interruptor (`isDisabled` de la primitiva).',
        accessibilityLabel:
          'Nombre accesible; tiene prioridad sobre `label`. Necesario sin etiqueta visible.',
        containerClassName:
          'Clases de la fila; se combinan con `items-center w-full gap-2`. Usa `w-auto` para que no ocupe todo el ancho.',
        trackColor:
          'Colores del riel `{ false, true }`, igual que en `Switch` de React Native.',
        thumbColor: 'Color del circulo.',
        ios_backgroundColor: 'Color de fondo en iOS mientras esta apagado.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<input type="checkbox" role="switch" />',
    },
    { platform: 'Android / iOS', output: '<Switch /> de React Native' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia con rol `switch` y su estado encendido/apagado.',
        'El nombre accesible es `accessibilityLabel` o, en su defecto, `label`. Sin ninguno el interruptor queda sin nombre.',
        'Teclado (web): `Tab` lo enfoca y `Espacio` lo alterna.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        '`onChange` no entrega el nuevo valor; usa la forma funcional `setEnabled((value) => !value)`.',
        'La fila ocupa todo el ancho (`w-full`) por defecto; con la etiqueta a la izquierda el interruptor queda junto a ella, no alineado a la derecha.',
        "No se integra con `useValidator`: `bind(nombre, { type: 'checkbox' })` entrega `isChecked`, no `value`. Para un booleano validado usa `Checkbox`.",
      ],
    },
  ],
  examples: [
    {
      id: 'SwitchBasic',
      title: 'Basico',
      description: 'Interruptor controlado con etiqueta.',
      Component: SwitchBasic,
    },
    {
      id: 'SwitchLabelPosition',
      title: 'Posicion de la etiqueta',
      description:
        '`labelPosition` coloca la etiqueta a la izquierda o a la derecha.',
      Component: SwitchLabelPosition,
    },
    {
      id: 'SwitchSizes',
      title: 'Tamanos',
      description:
        '`size` escala el interruptor; sin etiqueta usa `accessibilityLabel`.',
      Component: SwitchSizes,
    },
    {
      id: 'SwitchDisabled',
      title: 'Deshabilitado',
      description: '`disabled` bloquea el cambio en ambos estados.',
      Component: SwitchDisabled,
    },
  ],
  guide: 'components/ui/docs/formularios.md#switch',
};
