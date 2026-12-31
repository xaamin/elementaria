import { defaultElementariaTexts } from '@/components/lib/elementariaLang';
import { Editable, type EditableProps } from '@/components/ui/editable';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { EditableBasic } from './examples/EditableBasic';
import { EditableCustomLabel } from './examples/EditableCustomLabel';
import { EditableRequired } from './examples/EditableRequired';
import { EditableValidation } from './examples/EditableValidation';

const defaultPlaceholder = defaultElementariaTexts.enterValue;

function playgroundProps(values: ControlValues) {
  const placeholder = String(values.placeholder);

  return {
    label: String(values.label),
    value: String(values.value) || undefined,
    placeholder:
      placeholder && placeholder !== defaultPlaceholder
        ? placeholder
        : undefined,
    type: values.type === 'text' ? undefined : String(values.type),
    required: values.required === true,
  };
}

export const editableDoc: ComponentDoc = {
  slug: 'editable',
  folder: 'editable',
  name: 'Editable',
  description:
    'Edicion en linea de un valor puntual: muestra una etiqueta con un lapiz y, al pulsarla, un campo con botones para guardar o cancelar. La validacion y la persistencia quedan a cargo del consumidor.',
  importStatement: "import { Editable } from '@/components/ui/editable';",
  anatomy: [
    '<Editable',
    '  label={name}',
    '  value={name}',
    '  onSave={setName}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'label', default: 'Papeleria Central' },
      { type: 'text', name: 'value', default: 'Papeleria Central' },
      { type: 'text', name: 'placeholder', default: defaultPlaceholder },
      {
        type: 'select',
        name: 'type',
        options: ['text', 'password', 'email', 'tel', 'url', 'number'],
        default: 'text',
      },
      { type: 'boolean', name: 'required', default: false },
    ],
    render: (values) => {
      const props = playgroundProps(values);

      // Remount on every change: `Editable` reads `value` only once.
      return (
        <VStack className="w-full max-w-md">
          <Editable
            key={JSON.stringify(props)}
            {...props}
            type={props.type as EditableProps['type']}
            onSave={() => {}}
          />
        </VStack>
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Editable } from '@/components/ui/editable';"],
        jsxElement('Editable', {
          ...playgroundProps(values),
          onSave: { expression: '(value) => {}' },
        }),
      ),
  },
  members: [
    {
      name: 'Editable',
      propsType: 'EditableProps',
      description:
        'Alterna entre el modo lectura (etiqueta pulsable con icono de lapiz) y el modo edicion (campo de texto con botones Guardar y Cancelar).',
      props: {
        label:
          'Contenido del modo lectura y nombre accesible del campo cuando es texto. No se sustituye por `value`: para mostrar el valor actual pasalo tambien como `label`.',
        value:
          'Texto inicial del campo. Se lee solo al montar; cambia la `key` del componente para resincronizarlo.',
        onSave:
          'Recibe el texto al pulsar Guardar o `Enter`. Cierra la edicion de inmediato; no espera promesas ni muestra errores remotos.',
        required:
          'Valida texto no vacio (con `trim`) y muestra `requiredField` de `useElementariaLang`. Con valor inicial vacio el error aparece al entrar a edicion y Guardar queda bloqueado.',
        validate:
          'Devuelve un mensaje de error o nada. Mientras hay error, Guardar y `Enter` quedan bloqueados.',
        type: 'Tipo del campo (`text`, `password`, `number`, `email`, `tel`, `url`).',
        placeholder:
          'Placeholder del campo y texto del modo lectura cuando `label` esta vacio. Si no es texto, el campo no recibe placeholder.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        'Lectura: <div role="button" tabindex="0" />. Edicion: <input /> y dos <button type="button" />',
    },
    {
      platform: 'Android / iOS',
      output:
        'Lectura: <Pressable />. Edicion: <TextInput /> y dos <Pressable />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'El modo lectura es un boton cuyo nombre accesible es el texto de `label` (o de `placeholder` si `label` esta vacio).',
        'El campo de edicion se nombra con `label` solo cuando es texto; con un `label` JSX no recibe nombre propio.',
        'Los botones de solo icono se anuncian como `Guardar` y `Cancelar`.',
        'Al entrar a edicion el campo recibe el foco (`autoFocus`). `Enter` guarda si no hay error y `Escape` cancela.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'La validacion corre al entrar a edicion, al cambiar el texto y al guardar: un texto invalido nunca llega a `onSave`, aunque no se haya escrito nada.',
        'Al guardar el componente conserva el texto guardado aunque el consumidor no actualice `value`; cancelar vuelve al `value` recibido.',
        'Con `value` indefinido, cancelar deja el campo vacio.',
        'El mensaje de `required` y el placeholder por defecto salen de `useElementariaLang` (`requiredField` y `enterValue`): en ingles salvo que la app ponga los suyos.',
        'Para formularios completos usa `useValidator` y `FormLayout`; `Editable` es para ediciones puntuales.',
      ],
    },
  ],
  examples: [
    {
      id: 'EditableBasic',
      title: 'Basico',
      description:
        '`label` y `value` muestran el mismo estado; la `key` resincroniza el texto al guardar.',
      Component: EditableBasic,
    },
    {
      id: 'EditableRequired',
      title: 'Requerido',
      description: '`required` bloquea Guardar mientras el texto esta vacio.',
      Component: EditableRequired,
    },
    {
      id: 'EditableValidation',
      title: 'Validacion propia',
      description:
        '`validate` devuelve el mensaje de error que bloquea el guardado.',
      Component: EditableValidation,
    },
    {
      id: 'EditableCustomLabel',
      title: 'Etiqueta personalizada',
      description:
        '`label` acepta JSX, por ejemplo un `Heading` como titulo editable.',
      Component: EditableCustomLabel,
    },
  ],
  guide: 'components/ui/docs/datos-y-archivos.md#editable',
};
