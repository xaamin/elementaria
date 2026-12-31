import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import type { InputPlaygroundProps } from './InputPlayground';
import { InputPlayground } from './InputPlayground';
import { InputBasic } from './examples/InputBasic';
import { InputFile } from './examples/InputFile';
import { InputFormComplete } from './examples/InputFormComplete';
import { InputPassword } from './examples/InputPassword';
import { InputSizes } from './examples/InputSizes';
import { InputStates } from './examples/InputStates';
import { InputWithSlot } from './examples/InputWithSlot';
import { InputWithValidation } from './examples/InputWithValidation';

function playgroundProps(values: ControlValues) {
  return {
    label: String(values.label) || undefined,
    placeholder: String(values.placeholder) || undefined,
    type: values.type === 'text' ? undefined : String(values.type),
    variant: values.variant === 'outline' ? undefined : String(values.variant),
    size: values.size === 'md' ? undefined : String(values.size),
    isRequired: values.isRequired === true,
    isDisabled: values.isDisabled === true,
    isReadOnly: values.isReadOnly === true,
    isInvalid: values.isInvalid === true,
  };
}

export const inputDoc: ComponentDoc = {
  slug: 'input',
  folder: 'form',
  name: 'Input',
  description:
    'Campo de texto controlado con etiqueta, error y estados de formulario. Compone `InputWrapper` (etiqueta y error) con la primitiva Input de Gluestack y se enlaza directamente con `bind` de `useValidator`.',
  importStatement: "import { Input } from '@/components/ui/form';",
  anatomy: [
    '<Input label="..." value={value} onChangeText={setValue}>',
    '  {/* slot opcional despues del campo */}',
    '</Input>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'label', default: 'Nombre' },
      { type: 'text', name: 'placeholder', default: 'Escribe tu nombre' },
      {
        type: 'select',
        name: 'type',
        options: ['text', 'password', 'number', 'email', 'tel', 'url', 'file'],
        default: 'text',
      },
      {
        type: 'select',
        name: 'variant',
        options: ['outline', 'underlined', 'rounded'],
        default: 'outline',
      },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg', 'xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'isRequired', default: false },
      { type: 'boolean', name: 'isDisabled', default: false },
      { type: 'boolean', name: 'isReadOnly', default: false },
      { type: 'boolean', name: 'isInvalid', default: false },
    ],
    render: (values) => {
      const { type, ...props } = playgroundProps(values);

      return (
        <InputPlayground
          {...props}
          type={type as InputPlaygroundProps['type']}
        />
      );
    },
    code: (values) => {
      const props = playgroundProps(values);

      if (props.type === 'file') {
        return exampleSource(
          [
            "import { useState } from 'react';",
            '',
            "import { Input } from '@/components/ui/form';",
            "import type { FileInputAsset } from '@/components/ui/form';",
          ],
          jsxElement('Input', {
            ...props,
            onChange: { expression: 'setFiles' },
          }),
          { body: 'const [files, setFiles] = useState<FileInputAsset[]>([]);' },
        );
      }

      return exampleSource(
        [
          "import { useState } from 'react';",
          '',
          "import { Input } from '@/components/ui/form';",
        ],
        jsxElement('Input', {
          ...props,
          value: { expression: 'value' },
          onChangeText: { expression: 'setValue' },
        }),
        { body: "const [value, setValue] = useState('');" },
      );
    },
  },
  members: [
    {
      name: 'Input',
      propsType: 'InputTextProps',
      description:
        'Campo de texto. Recibe tambien las props de `TextInput` de React Native (`value`, `onChangeText`, `placeholder`, `keyboardType`, `maxLength`...), que llegan al campo interno. `value` `undefined` se muestra como cadena vacia: el campo siempre es controlado.',
      defaults: { type: "'text'", variant: "'outline'", size: "'md' (h-10)" },
      props: {
        type: '`password` oculta el texto y agrega el boton Mostrar/Ocultar contrasena. `number`, `email`, `tel` y `url` eligen el teclado nativo y el `<input>` web: `number` usa `keyboardType="numeric"` (web `inputmode="numeric"`), `email` usa `email-address` sin mayusculas automaticas ni autocorreccion y con `autoComplete="email"` (web `type="email"`), `tel` usa `phone-pad` con `autoComplete="tel"` (web `type="tel"`) y `url` usa `url` sin mayusculas automaticas ni autocorreccion (web `type="url"`). Un `keyboardType` o `inputMode` propio reemplaza el teclado del tipo. `type="file"` cambia a la API de archivos (ver `Input type="file"`).',
        label:
          'Etiqueta visible sobre el campo. Si es texto, tambien es el nombre accesible del campo.',
        error:
          'Mensaje o mensajes de error. Solo se muestran con `isFieldDirty` o `isInvalid`.',
        isFieldDirty:
          'Indica que el usuario ya interactuo con el campo; junto con `error` lo marca invalido y muestra el mensaje. `bind` lo calcula.',
        isInvalid:
          'Fuerza el estado invalido aunque no haya mensaje o el campo no este marcado como modificado.',
        isRequired:
          'Marca el campo como obligatorio para la tecnologia asistiva (`aria-required`). La etiqueta no agrega un asterisco.',
        required:
          'Lo entrega `bind` cuando la regla incluye `required`; el componente no lo usa. Usa `isRequired` para el estado.',
        isDisabled: 'Deshabilita el campo; se combina con `disabled`.',
        disabled: 'Alias de `isDisabled`.',
        isReadOnly: 'Impide editar el campo; se combina con `readonly`.',
        readonly: 'Alias de `isReadOnly`.',
        size: 'Altura del contenedor: sm `h-9`, md `h-10`, lg `h-11`, xl `h-12`.',
        children:
          'Slot dentro del borde, despues del campo; util para sufijos o iconos.',
        helpText:
          'Aceptada por el tipo pero `Input` no la muestra. Para ayuda visible usa `Textarea` o un `Text` aparte.',
        containerClassName:
          'Clases del contenedor exterior (etiqueta, campo y error); se combinan con `grow`.',
        inputClassName: 'Clases del borde que rodea al campo.',
        className: 'Clases del campo de texto interno, no del contenedor.',
        variant:
          'Forma del borde: `outline` (borde completo), `underlined` (solo borde inferior, sin esquinas ni padding horizontal) o `rounded` (esquinas completas).',
        name: 'Se reenvia al campo; `bind` lo asigna con el nombre de la regla.',
        onFocus: 'Callback al enfocar el campo.',
        onBlur: 'Callback al perder el foco; `bind` lo usa para validar.',
        onKeyPress: 'Callback por cada tecla presionada.',
        ref: 'Referencia al `TextInput` interno (`InputRef`), por ejemplo para `focus()`.',
      },
    },
    {
      name: 'Input type="file"',
      propsType: 'FileInputProps',
      description:
        'Con `type="file"`, `Input` renderiza `FileInput`: una zona punteada pulsable que abre el selector de `expo-document-picker` en web, Android e iOS y muestra los nombres elegidos. Conserva la etiqueta, el error y los estados de formulario de `Input`, pero no acepta `value` ni `onChangeText`.',
      props: {
        label:
          'Etiqueta visible; si es texto tambien es el nombre accesible de la zona pulsable.',
        error:
          'Mensaje de error externo. Un error de seleccion propio tiene prioridad.',
        isFieldDirty: 'Junto con `error` marca el campo invalido.',
        isInvalid: 'Fuerza el estado invalido.',
        isRequired:
          'Marca el campo como obligatorio; se combina con `required`.',
        required: 'Alias de `isRequired`.',
        isDisabled: 'Deshabilita la seleccion; se combina con `disabled`.',
        isReadOnly: 'Impide abrir el selector.',
        size: 'Tamano del contenedor de formulario.',
        children: 'Contenido mostrado despues de la zona pulsable.',
        name: 'Aceptada por el tipo; no se reenvia a ningun elemento.',
        helpText: 'Texto de ayuda visible bajo el campo.',
        containerClassName: 'Clases del contenedor exterior.',
        accept:
          'Formatos aceptados separados por coma: MIME (`application/pdf`), comodines (`image/*`) o extensiones (`.xml`). Una seleccion fuera de la lista se rechaza con un error visible y `onError`.',
        multiple: 'Permite elegir varios archivos.',
        disabled: 'Alias de `isDisabled`.',
        className: 'Clases de la zona pulsable.',
        placeholder: 'Texto mientras no hay archivos seleccionados.',
        onChange:
          'Recibe los `FileInputAsset[]` elegidos (`uri`, `name`, `mimeType`, `size`; en web tambien `file`). No se llama si el usuario cancela.',
        onError:
          'Recibe el `Error` de una seleccion fallida o rechazada por `accept`; el mensaje tambien se muestra bajo el campo.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<input /> (type="password", "email", "tel" o "url" segun `type`; `number` da inputmode="numeric")',
    },
    { platform: 'Android / iOS', output: '<TextInput />' },
    {
      platform: 'Web, type="file"',
      output: '<button type="button" /> que abre el selector del navegador',
    },
    {
      platform: 'Android / iOS, type="file"',
      output: '<Pressable /> que abre el selector de documentos',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El nombre accesible es `aria-label`, luego `accessibilityLabel` y por ultimo el `label` de texto. Sin ninguno, la primitiva usa "Input Field": declara `accessibilityLabel` en campos sin etiqueta.',
        'El error se anuncia con rol `alert`, pero no se asocia al campo con `aria-describedby`.',
        'El boton de contrasena tiene rol `button` y nombre "Mostrar contrasena" u "Ocultar contrasena" segun el estado.',
        'La primitiva oculta el campo deshabilitado del arbol de accesibilidad (`aria-hidden`); para mostrar un valor que no se edita usa `isReadOnly`.',
      ],
    },
    {
      title: 'Validacion con useValidator',
      items: [
        'Expande `{...bind(nombre)}` de `@/hooks/useValidator`: entrega `value`, `onChangeText`, `onBlur`, `name`, `error`, `isFieldDirty` y un `onSubmitEditing` que cierra el teclado.',
        'Por defecto el error aparece al salir del campo o al llamar la funcion devuelta por `handleSubmit`; desde ese momento cada cambio vuelve a validar.',
        'Para contrasenas usa `bind(nombre, { type: \'password\' })`, que agrega `type="password"`.',
        '`bind` no entrega `isRequired`: pasalo explicitamente si quieres el estado obligatorio.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        '`onChangeText` siempre entrega texto, incluso con `type="number"` o `keyboardType` numerico; convierte el valor en el consumidor sin perder ceros iniciales.',
        '`type="number"` no produce `<input type="number">` en web: el campo es de texto con `inputmode="numeric"`, sin flechas ni validacion del navegador.',
        '`keyboardType`, `inputMode`, `autoCapitalize`, `autoComplete` y `autoCorrect` explicitos prevalecen sobre los que agrega `type`.',
        'La visibilidad de la contrasena es estado local del componente y se reinicia al remontar.',
        '`type="file"` cambia la API: renderiza `FileInput`, un boton que abre `expo-document-picker` y entrega `onChange(assets)`; no acepta `value` ni `onChangeText`. El componente recuerda los nombres elegidos, pero no permite quitarlos: para listas editables usa `FileUploader`.',
        'Mientras el selector esta abierto el campo queda ocupado (`busy`) e ignora nuevas pulsaciones.',
        'El componente no aplica mascaras, recorte de espacios ni debounce.',
      ],
    },
  ],
  examples: [
    {
      id: 'InputBasic',
      title: 'Basico',
      description: 'Campo controlado con `value` y `onChangeText`.',
      Component: InputBasic,
    },
    {
      id: 'InputPassword',
      title: 'Contrasena',
      description:
        '`type="password"` oculta el texto y agrega el boton para mostrarlo.',
      Component: InputPassword,
    },
    {
      id: 'InputStates',
      title: 'Estados',
      description:
        'Deshabilitado, solo lectura y con error (`error` + `isFieldDirty`).',
      Component: InputStates,
    },
    {
      id: 'InputSizes',
      title: 'Tamanos',
      description: '`size` ajusta la altura del contenedor.',
      Component: InputSizes,
    },
    {
      id: 'InputWithSlot',
      title: 'Con sufijo',
      description: '`children` se coloca dentro del borde, despues del campo.',
      Component: InputWithSlot,
    },
    {
      id: 'InputWithValidation',
      title: 'Validacion',
      description:
        '`bind` de `useValidator` conecta valor, error y estado; `handleSubmit` valida antes de continuar.',
      Component: InputWithValidation,
    },
    {
      id: 'InputFormComplete',
      title: 'Formulario completo',
      description:
        '`Form` agrupa `Input`, `Select` y `Textarea` enlazados al mismo `useValidator`; el envio nativo del formulario web y el boton comparten `handleSubmit`.',
      Component: InputFormComplete,
    },
    {
      id: 'InputFile',
      title: 'Archivos',
      description:
        '`type="file"` abre el selector de documentos; `accept` y `multiple` limitan la seleccion y `onError` informa los rechazos.',
      Component: InputFile,
    },
  ],
  guide: 'components/ui/docs/formularios.md#input',
};
