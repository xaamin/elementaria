import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { QuantityStepperPlayground } from './QuantityStepperPlayground';
import { QuantityStepperBasic } from './examples/QuantityStepperBasic';
import { QuantityStepperCart } from './examples/QuantityStepperCart';
import { QuantityStepperSizes } from './examples/QuantityStepperSizes';
import { QuantityStepperSquare } from './examples/QuantityStepperSquare';

function playgroundProps(values: ControlValues) {
  return {
    size: values.size === 'md' ? undefined : (values.size as 'xs' | 'sm'),
    rounded: values.rounded === false ? false : undefined,
  };
}

export const quantityStepperDoc: ComponentDoc = {
  slug: 'quantity-stepper',
  folder: 'quantity-stepper',
  name: 'QuantityStepper',
  description:
    'Campo numerico controlado con botones para disminuir y aumentar en una unidad. Acepta escritura libre que se interpreta al confirmar o perder el foco; no aplica minimos, maximos ni reglas de inventario.',
  importStatement:
    "import { QuantityStepper } from '@/components/ui/quantity-stepper';",
  anatomy: [
    '<QuantityStepper',
    '  value={quantity}',
    '  onChange={setQuantity}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'size',
        options: ['md', 'sm', 'xs'],
        default: 'md',
      },
      { type: 'boolean', name: 'rounded', default: true },
    ],
    render: (values) => (
      <QuantityStepperPlayground {...playgroundProps(values)} />
    ),
    code: (values) => {
      const { size, rounded } = playgroundProps(values);

      return exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { QuantityStepper } from '@/components/ui/quantity-stepper';",
        ],
        jsxElement('QuantityStepper', {
          size,
          rounded: rounded === false ? { expression: 'false' } : undefined,
          value: { expression: 'quantity' },
          onChange: { expression: 'setQuantity' },
        }),
        { body: 'const [quantity, setQuantity] = useState(1);' },
      );
    },
  },
  members: [
    {
      name: 'QuantityStepper',
      propsType: 'QuantityStepperProps',
      description:
        'Fila con boton de disminuir, campo de texto y boton de aumentar. Muestra `value`; el texto escrito se conserva en estado local solo hasta confirmar la edicion.',
      defaults: {
        size: 'undefined (botones `md`, campo `w-24`)',
      },
      props: {
        value:
          'Cantidad actual del consumidor. Los botones calculan `value - 1` y `value + 1` sobre este valor.',
        onChange:
          'Recibe la nueva cantidad numerica. El consumidor debe devolverla en `value`.',
        rounded:
          'Botones circulares (ancho igual a la altura). Con `false` usan la forma normal de `Button`.',
        size: 'Tamano de los botones (`xs` o `sm`). Con `sm` el campo mide `w-16`; en otro caso `w-24`.',
        buttonClassName: 'Clases adicionales para ambos botones.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<button type="button" />, <input /> y <button type="button" />',
    },
    {
      platform: 'Android / iOS',
      output: '<Pressable />, <TextInput /> y <Pressable />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Los botones de solo icono se anuncian como `Disminuir cantidad` y `Aumentar cantidad`.',
        'El campo se llama `Cantidad`; si hay varios en la pantalla, el nombre no distingue a que producto pertenece cada uno.',
        'Con el campo vacio se marca como invalido, sin mensaje de error.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'El texto se interpreta con `parseFloat` al perder el foco o terminar la edicion. Si no es numerico vuelve al `value` actual sin llamar a `onChange`.',
        '`parseFloat` acepta decimales, negativos y prefijos numericos (`3abc` se emite como `3`). Valida la cantidad en el dominio.',
        'No hay `min`, `max`, `step` ni `disabled`: los botones siempre restan o suman 1.',
        'Despues de cada cambio el campo vuelve a mostrar `value`, aunque no cambie: si el consumidor ajusta el valor (por ejemplo, limitar a 1 cuando se emite 0), el campo muestra el valor ajustado.',
      ],
    },
  ],
  examples: [
    {
      id: 'QuantityStepperBasic',
      title: 'Basico',
      description: 'Cantidad controlada con `value` y `onChange`.',
      Component: QuantityStepperBasic,
    },
    {
      id: 'QuantityStepperSizes',
      title: 'Tamanos',
      description: '`size` ajusta los botones; `sm` tambien reduce el campo.',
      Component: QuantityStepperSizes,
    },
    {
      id: 'QuantityStepperSquare',
      title: 'Botones no circulares',
      description:
        '`rounded={false}` con `buttonClassName` para personalizar los botones.',
      Component: QuantityStepperSquare,
    },
    {
      id: 'QuantityStepperCart',
      title: 'En una linea de venta',
      description: 'La cantidad recalcula el subtotal del consumidor.',
      Component: QuantityStepperCart,
    },
  ],
  guide: 'components/ui/docs/datos-y-archivos.md#quantitystepper',
};
