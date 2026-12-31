import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { TextareaPlayground } from './TextareaPlayground';
import { TextareaBasic } from './examples/TextareaBasic';
import { TextareaCharacterCount } from './examples/TextareaCharacterCount';
import { TextareaStates } from './examples/TextareaStates';
import { TextareaWithValidation } from './examples/TextareaWithValidation';

function playgroundProps(values: ControlValues) {
  return {
    label: String(values.label) || undefined,
    placeholder: String(values.placeholder) || undefined,
    helpText: String(values.helpText) || undefined,
    isRequired: values.isRequired === true,
    disabled: values.disabled === true,
    readonly: values.readonly === true,
    isInvalid: values.isInvalid === true,
  };
}

export const textareaDoc: ComponentDoc = {
  slug: 'textarea',
  folder: 'form',
  name: 'Textarea',
  description:
    'Campo de texto de varias lineas con etiqueta, ayuda y error. Usa el mismo enlace `value` + `onChangeText` que `Input`, por lo que funciona con `bind` de `useValidator`.',
  importStatement: "import { Textarea } from '@/components/ui/form';",
  anatomy: '<Textarea label="..." value={value} onChangeText={setValue} />',
  playground: {
    controls: [
      { type: 'text', name: 'label', default: 'Notas' },
      {
        type: 'text',
        name: 'placeholder',
        default: 'Agrega informacion adicional',
      },
      { type: 'text', name: 'helpText', default: '' },
      { type: 'boolean', name: 'isRequired', default: false },
      { type: 'boolean', name: 'disabled', default: false },
      { type: 'boolean', name: 'readonly', default: false },
      { type: 'boolean', name: 'isInvalid', default: false },
    ],
    render: (values) => <TextareaPlayground {...playgroundProps(values)} />,
    code: (values) =>
      exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { Textarea } from '@/components/ui/form';",
        ],
        jsxElement('Textarea', {
          ...playgroundProps(values),
          value: { expression: 'value' },
          onChangeText: { expression: 'setValue' },
        }),
        { body: "const [value, setValue] = useState('');" },
      ),
  },
  members: [
    {
      name: 'Textarea',
      propsType: 'TextareaProps',
      description:
        'Area de texto con altura fija de 100 px. Recibe tambien las props de `TextInput` (`value`, `onChangeText`, `placeholder`, `maxLength`...); estas se reenvian tanto a la raiz como al campo interno.',
      props: {
        label:
          'Etiqueta visible; si es texto tambien es el nombre accesible del campo.',
        helpText: 'Texto de ayuda debajo del campo.',
        error:
          'Mensaje o mensajes de error; se muestran con `isFieldDirty` o `isInvalid`.',
        isFieldDirty:
          'El usuario ya interactuo con el campo; junto con `error` lo marca invalido. `bind` lo calcula.',
        isInvalid: 'Fuerza el estado invalido.',
        isRequired:
          'Estado obligatorio (`aria-required`); no agrega un asterisco.',
        disabled: 'Deshabilita el campo.',
        isDisabled:
          'Deshabilita el campo; si se pasa, prevalece sobre `disabled`.',
        readonly: 'Impide editar el campo.',
        isReadOnly:
          'Impide editar el campo; si se pasa, prevalece sobre `readonly`.',
        size: 'Tamano de la tipografia del campo (sm, md, lg, xl); por defecto `md`.',
        variant: 'Variante de la plantilla; solo existe `default`.',
        style: 'Estilos que se aplican a la raiz y al campo.',
        containerClassName:
          'Clases del contenedor exterior; se combinan con `grow`.',
        children:
          'Se reenvia a la raiz despues del campo; normalmente no se usa.',
        required:
          'Lo entrega `bind` segun las reglas; el componente no lo usa.',
        name: 'Se reenvia al campo; `bind` lo asigna.',
        type: 'Se reenvia al campo; no cambia el comportamiento del area de texto.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<textarea />' },
    { platform: 'Android / iOS', output: '<TextInput multiline />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El nombre accesible es `aria-label`, `accessibilityLabel` o el `label` de texto. Sin ninguno, la primitiva usa "Input Field".',
        'El error se anuncia con rol `alert`, pero no se asocia al campo con `aria-describedby`.',
        'La primitiva oculta el campo deshabilitado del arbol de accesibilidad; para mostrar texto que no se edita usa `readonly`.',
      ],
    },
    {
      title: 'Validacion con useValidator',
      items: [
        'Expande `{...bind(nombre)}`: entrega `value`, `onChangeText`, `onBlur`, `error` e `isFieldDirty`, y valida al salir del campo.',
        '`bind` tambien agrega un `onSubmitEditing` que cierra el teclado; en un area multilinea `Enter` inserta un salto de linea.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'La altura es fija (`h-[100px]`) y no crece con el contenido; ajustala con `className`, que llega a la raiz y al campo.',
        '`maxLength` limita la escritura, pero el contador de caracteres corresponde al consumidor.',
      ],
    },
  ],
  examples: [
    {
      id: 'TextareaBasic',
      title: 'Basico',
      description: 'Area de texto controlada con `value` y `onChangeText`.',
      Component: TextareaBasic,
    },
    {
      id: 'TextareaCharacterCount',
      title: 'Contador de caracteres',
      description:
        '`helpText` acepta texto calculado; `maxLength` limita la escritura.',
      Component: TextareaCharacterCount,
    },
    {
      id: 'TextareaStates',
      title: 'Estados',
      description: 'Deshabilitada, solo lectura y con error.',
      Component: TextareaStates,
    },
    {
      id: 'TextareaWithValidation',
      title: 'Validacion',
      description: '`bind` de `useValidator` con reglas `required` y `min:10`.',
      Component: TextareaWithValidation,
    },
  ],
  guide: 'components/ui/docs/formularios.md#textarea',
};
