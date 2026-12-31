import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { SelectPlayground } from './SelectPlayground';
import { SelectBasic } from './examples/SelectBasic';
import { SelectDisabledOptions } from './examples/SelectDisabledOptions';
import { SelectStates } from './examples/SelectStates';
import { SelectWithValidation } from './examples/SelectWithValidation';

const options = [
  { value: 'personal', label: 'Personal' },
  { value: 'equipo', label: 'Equipo' },
  { value: 'archivado', label: 'Archivado', disabled: true },
];

const optionsSource = [
  'const options = [',
  "  { value: 'personal', label: 'Personal' },",
  "  { value: 'equipo', label: 'Equipo' },",
  "  { value: 'archivado', label: 'Archivado', disabled: true },",
  '];',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    label: String(values.label) || undefined,
    placeholder: String(values.placeholder) || undefined,
    size: values.size === 'md' ? undefined : String(values.size),
    isRequired: values.isRequired === true,
    isDisabled: values.isDisabled === true,
    isInvalid: values.isInvalid === true,
  };
}

export const selectDoc: ComponentDoc = {
  slug: 'select',
  folder: 'form',
  name: 'Select',
  description:
    'Selector de una opcion de un catalogo fijo. Recibe las opciones como datos (`options`), muestra la etiqueta de la opcion elegida y notifica solo su `value`. Comparte etiqueta y error con los demas campos mediante `InputWrapper`.',
  importStatement: "import { Select } from '@/components/ui/form';",
  anatomy: [
    '<Select',
    '  label="..."',
    '  options={[{ value, label, disabled? }]}',
    '  value={value}',
    '  onValueChange={setValue}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'label', default: 'Categoria' },
      { type: 'text', name: 'placeholder', default: 'Selecciona una opcion' },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg', 'xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'isRequired', default: false },
      { type: 'boolean', name: 'isDisabled', default: false },
      { type: 'boolean', name: 'isInvalid', default: false },
    ],
    render: (values) => (
      <SelectPlayground
        options={options}
        {...playgroundProps(values)}
      />
    ),
    code: (values) =>
      exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { Select } from '@/components/ui/form';",
        ],
        jsxElement('Select', {
          ...playgroundProps(values),
          options: { expression: 'options' },
          value: { expression: 'value' },
          onValueChange: { expression: 'setValue' },
        }),
        {
          preamble: optionsSource,
          body: "const [value, setValue] = useState('');",
        },
      ),
  },
  members: [
    {
      name: 'Select',
      propsType: 'SelectProps',
      description:
        'Campo de seleccion. Busca la opcion cuyo `value` es estrictamente igual a `value`; si no la encuentra muestra el `placeholder`.',
      defaults: { size: "'md' (min-h-10)" },
      props: {
        options:
          'Opciones `{ value, label, disabled? }` (`SelectOption[]`). Usa valores string unicos; `label` es el texto visible.',
        value:
          'Valor seleccionado. Una cadena que no coincide con ninguna opcion se muestra sin seleccion.',
        onValueChange:
          'Recibe el `value` de la opcion elegida, no su etiqueta.',
        onChange:
          'Alternativa a `onValueChange`. Si existe, la **sustituye**: no se llaman ambos.',
        placeholder:
          'Texto mientras no hay seleccion. Sin `label`, tambien es el nombre accesible.',
        label: 'Etiqueta visible; si es texto nombra el selector.',
        error:
          'Mensaje o mensajes de error; se muestran con `isFieldDirty` o `isInvalid`.',
        isFieldDirty:
          'El usuario ya interactuo con el campo; junto con `error` lo marca invalido.',
        isInvalid: 'Fuerza el estado invalido.',
        isRequired:
          'Estado obligatorio del contenedor; no agrega un asterisco.',
        isDisabled:
          'Deshabilita el selector a traves del contexto del contenedor: no abre la lista.',
        isReadOnly: 'Estado de solo lectura del contenedor.',
        size: 'Altura minima del trigger: sm `min-h-9`, md `min-h-10`, lg `min-h-11`, xl `min-h-12`.',
        containerClassName: 'Clases del contenedor exterior.',
        children:
          'Se extrae y no se representa: las opciones solo se declaran con `options`.',
        helpText: 'Aceptada por el tipo pero `Select` no la muestra.',
        required:
          'Lo entrega `bind` segun las reglas; el componente no lo usa. Usa `isRequired`.',
        name: 'Se reenvia a la raiz de la primitiva.',
        onOpen: 'Callback al abrir la lista.',
        onClose:
          "Callback al cerrar la lista; `bind(nombre, { type: 'select' })` lo usa para validar.",
        closeOnOverlayClick:
          'Cierra la hoja de opciones nativa al pulsar el fondo.',
        defaultValue:
          'Se reenvia a la primitiva; no cambia la opcion mostrada, que depende de `value`.',
        selectedLabel:
          'Se reenvia a la primitiva; la etiqueta visible se calcula con `options`.',
        initialLabel:
          'Se reenvia a la primitiva; la etiqueta visible se calcula con `options`.',
        isHovered: 'Estado de hover reenviado a la primitiva.',
        isFocused: 'Estado de foco reenviado a la primitiva.',
        isFocusVisible: 'Estado de foco visible reenviado a la primitiva.',
      },
    },
    {
      name: 'SelectOption',
      propsType: 'SelectOption',
      description: 'Forma de cada elemento de `options`.',
      props: {
        value: 'Valor que recibe `onValueChange`; debe ser unico.',
        label: 'Texto visible en la lista y en el campo.',
        disabled: 'Muestra la opcion sin permitir elegirla.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<select> nativo transparente sobre el trigger',
    },
    {
      platform: 'Android / iOS',
      output: '<Pressable /> que abre un Actionsheet',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El nombre accesible es `aria-label`, `accessibilityLabel`, el `label` de texto o, en ultimo caso, el `placeholder`.',
        'En web el `<select>` del navegador se nombra con el trigger (`aria-labelledby`) y se opera con el teclado nativo: flechas, `Enter` y `Espacio`.',
        'El placeholder es una opcion deshabilitada mientras no hay seleccion.',
        'El trigger expone la etiqueta de la opcion elegida como `accessibilityValue`.',
      ],
    },
    {
      title: 'Validacion con useValidator',
      items: [
        "Usa `{...bind(nombre, { type: 'select' })}`: entrega `value`, `onValueChange`, `error`, `isFieldDirty` y un `onClose` que valida al cerrar la lista.",
        'El error aparece al cerrar la lista o al llamar la funcion devuelta por `handleSubmit`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        "Solo admite seleccion simple de cadenas; no conviertas `'01'` a `1` ni compares por etiqueta.",
        'Para catalogos remotos o grandes usa `Autocomplete`.',
      ],
    },
  ],
  examples: [
    {
      id: 'SelectBasic',
      title: 'Basico',
      description: 'Selector controlado con `value` y `onValueChange`.',
      Component: SelectBasic,
    },
    {
      id: 'SelectDisabledOptions',
      title: 'Opciones deshabilitadas',
      description:
        '`disabled` en una opcion impide elegirla; el valor inicial se muestra sin placeholder.',
      Component: SelectDisabledOptions,
    },
    {
      id: 'SelectStates',
      title: 'Estados',
      description: 'Selector deshabilitado y con error.',
      Component: SelectStates,
    },
    {
      id: 'SelectWithValidation',
      title: 'Validacion',
      description:
        "`bind(nombre, { type: 'select' })` conecta el selector con `useValidator`.",
      Component: SelectWithValidation,
    },
  ],
  guide: 'components/ui/docs/formularios.md#select',
};
