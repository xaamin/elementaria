import type { ComponentDoc } from '../types';
import { FileUploaderAccept } from './examples/FileUploaderAccept';
import { FileUploaderBasic } from './examples/FileUploaderBasic';
import { FileUploaderCustomDelete } from './examples/FileUploaderCustomDelete';
import { FileUploaderListOnly } from './examples/FileUploaderListOnly';

export const fileUploaderDoc: ComponentDoc = {
  slug: 'file-uploader',
  folder: 'file-uploader',
  name: 'FileUploader',
  description:
    'Zona para elegir archivos del navegador y lista de los seleccionados con nombre, extension, tamano y boton para eliminar. Acumula la seleccion en un arreglo `File[]` controlado por el consumidor. **Solo web** y no sube nada: el envio corresponde al consumidor.',
  importStatement:
    "import { FileUploader } from '@/components/ui/file-uploader';",
  anatomy: [
    '<FileUploader',
    '  files={files}',
    '  onChange={setFiles}',
    '  hideOnSelectFiles',
    '/>',
  ].join('\n'),
  members: [
    {
      name: 'FileUploader',
      propsType: 'FileUploaderProps',
      description:
        'Las demas props de `<input>` (`accept`, `multiple`, `id`, `name`...) llegan al input de archivo oculto.',
      props: {
        files:
          'Seleccion controlada: arreglo de `File` o `FileList` (`UploadFileCollection`).',
        onChange:
          'Recibe un `File[]` con los archivos existentes seguidos de los nuevos; tambien se llama al eliminar si no hay `onDelete`.',
        onDelete:
          'Opcional. Recibe `(index, file)` y delega la eliminacion: el consumidor actualiza `files`.',
        hideOnSelectFiles:
          'Muestra la zona de seleccion solo mientras `files` esta vacio. **Con el valor por defecto `false` la zona no se muestra** (ver notas).',
        showSelectedFilesList: 'Muestra la lista de archivos seleccionados.',
        label:
          'Texto de la zona de seleccion. Si es texto tambien es su nombre accesible; si es un nodo, el nombre es `selectFiles` de `useElementariaLang`.',
        containerClassName:
          'Clases del contenedor; se combinan con `p-4 gap-4`.',
      },
    },
  ],
  webOnly: true,
  platforms: [
    {
      platform: 'Web',
      output: '<button> con <input type="file" /> oculto + lista de archivos',
    },
    {
      platform: 'Android / iOS',
      output: 'No soportado: depende de <input> y File del DOM',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La zona de seleccion es un boton con el nombre del `label` de texto; activarlo abre el selector de archivos del navegador.',
        'Cada archivo de la lista tiene un boton "Eliminar <nombre>".',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'La zona de seleccion se representa con `!hideOnSelectFiles || (hideOnSelectFiles && files.length === 0 && ...)`: con el valor por defecto el resultado es `true` y **no aparece**. Pasa `hideOnSelectFiles` para mostrarla mientras no haya archivos; se oculta al seleccionar y reaparece al eliminarlos todos.',
        'Al elegir archivos concatena los existentes y los nuevos y limpia el input para poder volver a elegir el mismo archivo. No deduplica ni valida tipo o tamano.',
        '`accept` solo filtra el dialogo del navegador; valida tipo y tamano antes de enviar.',
        'La lista usa `file.name` como `key`: dos archivos con el mismo nombre generan claves repetidas.',
        'En Android e iOS usa `Input type="file"` (`FileInput`), que abre `expo-document-picker`.',
      ],
    },
  ],
  examples: [
    {
      id: 'FileUploaderBasic',
      title: 'Basico',
      description:
        '`hideOnSelectFiles` muestra la zona mientras no hay archivos; `multiple` permite varios a la vez.',
      Component: FileUploaderBasic,
    },
    {
      id: 'FileUploaderAccept',
      title: 'Tipos aceptados',
      description: '`accept` y `label` personalizan el selector.',
      Component: FileUploaderAccept,
    },
    {
      id: 'FileUploaderCustomDelete',
      title: 'Eliminacion personalizada',
      description:
        'Con `onDelete` el consumidor decide como actualizar `files`.',
      Component: FileUploaderCustomDelete,
    },
    {
      id: 'FileUploaderListOnly',
      title: 'Solo lista',
      description:
        'Con el valor por defecto de `hideOnSelectFiles` solo se muestra la lista de archivos.',
      Component: FileUploaderListOnly,
    },
  ],
  guide: 'components/ui/docs/datos-y-archivos.md#fileuploader',
};
