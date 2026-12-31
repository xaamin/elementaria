import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { CheckboxPlayground } from './CheckboxPlayground';
import { CheckboxBasic } from './examples/CheckboxBasic';
import { CheckboxIndeterminate } from './examples/CheckboxIndeterminate';
import { CheckboxStates } from './examples/CheckboxStates';
import { CheckboxWithValidation } from './examples/CheckboxWithValidation';

function playgroundProps(values: ControlValues) {
  return {
    isIndeterminate: values.isIndeterminate === true,
    isDisabled: values.isDisabled === true,
    isInvalid: values.isInvalid === true,
  };
}

export const checkboxDoc: ComponentDoc = {
  slug: 'checkbox',
  folder: 'form',
  name: 'Checkbox',
  description:
    'Casilla de verificacion booleana con texto, ayuda y error. El contrato recomendado es `isChecked` + `onChange(boolean)`; tambien muestra el estado parcial con `isIndeterminate`.',
  importStatement: "import { Checkbox } from '@/components/ui/form';",
  anatomy: [
    '<Checkbox isChecked={checked} onChange={setChecked}>',
    '  Texto de la casilla',
    '</Checkbox>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'children', default: 'Acepto los terminos' },
      { type: 'boolean', name: 'isIndeterminate', default: false },
      { type: 'boolean', name: 'isDisabled', default: false },
      { type: 'boolean', name: 'isInvalid', default: false },
    ],
    render: (values) => (
      <CheckboxPlayground {...playgroundProps(values)}>
        {String(values.children) || 'Casilla'}
      </CheckboxPlayground>
    ),
    code: (values) =>
      exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { Checkbox } from '@/components/ui/form';",
        ],
        jsxElement(
          'Checkbox',
          {
            ...playgroundProps(values),
            isChecked: { expression: 'checked' },
            onChange: { expression: 'setChecked' },
          },
          String(values.children) || 'Casilla',
        ),
        { body: 'const [checked, setChecked] = useState(false);' },
      ),
  },
  members: [
    {
      name: 'Checkbox',
      propsType: 'CheckboxProps',
      description:
        'Casilla con indicador, icono y texto. El texto es `children` o, si no hay hijos, `label`.',
      props: {
        isChecked:
          'Estado seleccionado controlado. Es la prop recomendada y la que entrega `bind`.',
        onChange: 'Recibe el siguiente valor booleano al pulsar la casilla.',
        checked:
          'Alias de `isChecked`; si se pasan ambos gana `isChecked`. No mezcles los dos nombres.',
        defaultIsChecked: 'Estado inicial no controlado de la primitiva.',
        isIndeterminate:
          'Muestra un signo menos para una seleccion parcial. No cambia el valor de `isChecked`.',
        children: 'Texto de la casilla; tiene prioridad sobre `label`.',
        label:
          'Texto de la casilla cuando no hay `children`. No se muestra como etiqueta encima del control.',
        value:
          "Valor de la casilla para la primitiva (por defecto `''`); en web sirve de nombre accesible de respaldo.",
        helpText: 'Texto de ayuda debajo de la casilla.',
        error:
          'Mensaje o mensajes de error; se muestran con `isFieldDirty` o `isInvalid`.',
        isFieldDirty:
          'El usuario ya interactuo con el campo; junto con `error` lo marca invalido.',
        isInvalid: 'Fuerza el estado invalido de la casilla y del contenedor.',
        isDisabled:
          'Deshabilita la casilla a traves del contexto del contenedor.',
        disabled:
          'Se extrae y **no se usa**: no deshabilita la casilla. Usa `isDisabled`.',
        isReadOnly: 'Estado de solo lectura del contenedor.',
        isRequired: 'Estado obligatorio del contenedor.',
        size: 'Se pasa al contenedor, no a la casilla; el indicador mide siempre 20 px.',
        containerClassName:
          'Clases del contenedor exterior; se combinan con `grow`.',
        required:
          'Lo entrega `bind` segun las reglas; el componente no lo usa.',
        name: 'Se reenvia a la primitiva.',
        context: 'Contexto de estilos de la primitiva; uso interno.',
        isHovered: 'Estado de hover reenviado a la primitiva.',
        isFocusVisible: 'Estado de foco visible reenviado a la primitiva.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<label> con <input type="checkbox" /> visualmente oculto',
    },
    { platform: 'Android / iOS', output: '<Pressable role="checkbox" />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia con rol `checkbox` y su estado seleccionado.',
        'El nombre accesible es `aria-label`, `accessibilityLabel` o el texto de la casilla cuando es una cadena.',
        'Teclado (web): `Tab` enfoca la casilla y `Espacio` la alterna.',
        'El estado parcial es solo visual: comunica la seleccion de los hijos en texto si es relevante.',
      ],
    },
    {
      title: 'Validacion con useValidator',
      items: [
        "Usa `{...bind(nombre, { type: 'checkbox' })}`: entrega `isChecked`, `onChange`, `error` e `isFieldDirty`.",
        "El hook considera seleccionado solo el booleano `true`; transforma `1`, `'1'` o `'true'` de la API antes de precargar.",
        'Para exigir la casilla usa la regla `accepted`. El error aparece al enviar con `handleSubmit`; la casilla no valida al perder el foco.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Tambien se importa desde `@/components/ui/checkbox`; es el mismo componente.',
        'Cada casilla es independiente: para listas de seleccion multiple guarda un arreglo en el estado del consumidor.',
        'Para un ajuste que se aplica de inmediato, considera `Switch`.',
      ],
    },
  ],
  examples: [
    {
      id: 'CheckboxBasic',
      title: 'Basico',
      description: 'Casilla controlada con `isChecked` y `onChange`.',
      Component: CheckboxBasic,
    },
    {
      id: 'CheckboxIndeterminate',
      title: 'Seleccion parcial',
      description:
        '`isIndeterminate` indica que solo algunos elementos estan seleccionados.',
      Component: CheckboxIndeterminate,
    },
    {
      id: 'CheckboxStates',
      title: 'Estados',
      description: 'Deshabilitada, con texto de ayuda y con error.',
      Component: CheckboxStates,
    },
    {
      id: 'CheckboxWithValidation',
      title: 'Validacion',
      description:
        "`bind(nombre, { type: 'checkbox' })` con la regla `accepted` exige marcar la casilla.",
      Component: CheckboxWithValidation,
    },
  ],
  guide: 'components/ui/docs/formularios.md#checkbox',
};
