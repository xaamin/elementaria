import type { ButtonVariant } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { EmptyStateBasic } from './examples/EmptyStateBasic';
import { EmptyStateCompact } from './examples/EmptyStateCompact';
import { EmptyStateMultiline } from './examples/EmptyStateMultiline';
import { EmptyStateWithAction } from './examples/EmptyStateWithAction';

const buttonVariants = [
  'light',
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'link',
] as const;

function playgroundProps(values: ControlValues) {
  const buttonText = String(values.buttonText) || undefined;

  return {
    title: String(values.title) || undefined,
    description: String(values.description),
    buttonText,
    buttonVariant:
      buttonText && values.buttonVariant !== 'light'
        ? (values.buttonVariant as ButtonVariant)
        : undefined,
  };
}

export const emptyStateDoc: ComponentDoc = {
  slug: 'empty-state',
  folder: 'empty-state',
  name: 'EmptyState',
  description:
    'Estado vacio de listados y busquedas: ilustracion, titulo, una o varias lineas de descripcion y una accion opcional. Mostrarlo solo despues de una respuesta vacia confirmada, no durante la carga ni ante un error.',
  importStatement: "import { EmptyState } from '@/components/ui/empty-state';",
  anatomy: [
    '<EmptyState',
    '  image="..."',
    '  title="..."',
    '  description={[...]}',
    '  buttonText="..."',
    '  buttonAction={() => {}}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      { type: 'text', name: 'title', default: 'Sin registros' },
      {
        type: 'text',
        name: 'description',
        default: 'Todavia no hay elementos.',
      },
      { type: 'text', name: 'buttonText', default: 'Crear' },
      {
        type: 'select',
        name: 'buttonVariant',
        options: buttonVariants,
        default: 'light',
      },
    ],
    render: (values) => (
      <EmptyState
        {...playgroundProps(values)}
        buttonAction={() => {}}
      />
    ),
    code: (values) => {
      const props = playgroundProps(values);

      return exampleSource(
        ["import { EmptyState } from '@/components/ui/empty-state';"],
        jsxElement('EmptyState', {
          ...props,
          buttonAction: props.buttonText
            ? { expression: '() => {}' }
            : undefined,
        }),
      );
    },
  },
  members: [
    {
      name: 'EmptyState',
      propsType: 'EmptyStateProps',
      description:
        'Columna centrada con la imagen, los textos y, si hay `buttonText`, un `Button`. No recibe `className` ni hijos.',
      defaults: { image: 'list-empty.png (recurso local)' },
      props: {
        description:
          'Obligatoria. Un string es una linea; un arreglo crea un `Text` por elemento.',
        title: 'Titulo en negritas (`text-xl`) sobre la descripcion.',
        image:
          'URI de la imagen (se convierte en `{ uri }`). Sin ella se usa la ilustracion local de lista vacia.',
        imageClassName:
          'Clases de la imagen; se combinan con `aspect-[350/350] w-full max-w-[250px]`.',
        alt: 'Texto alternativo de la imagen. Si se omite se usa `title`.',
        buttonText:
          'Texto del boton de accion. Si esta vacio no se muestra el boton.',
        buttonVariant: 'Variante del `Button` de accion.',
        buttonAction: 'Callback del boton (`onPress`), sin argumentos.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div> con imagen, textos y <button type="button" /> opcional',
    },
    {
      platform: 'Android / iOS',
      output: '<View> con <Image />, <Text /> y <Pressable /> opcional',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'La imagen toma su nombre accesible de `alt` o, en su defecto, de `title`. Sin ninguno de los dos queda sin nombre.',
        'El boton de accion se anuncia con rol `button` y su nombre es `buttonText`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No representa carga ni error: usa `Loading`/`Spinner` mientras llega la respuesta y `Alert` o `ResponseError` ante fallos.',
        'El tamano de la imagen se limita a 250px de ancho con proporcion cuadrada; ajustalo con `imageClassName`.',
        'No expone `className`: para cambiar el espaciado envuelvelo en un contenedor.',
      ],
    },
  ],
  examples: [
    {
      id: 'EmptyStateBasic',
      title: 'Basico',
      description:
        'Titulo y una linea de descripcion con la imagen por defecto.',
      Component: EmptyStateBasic,
    },
    {
      id: 'EmptyStateMultiline',
      title: 'Varias lineas',
      description: 'Un arreglo en `description` crea una linea por elemento.',
      Component: EmptyStateMultiline,
    },
    {
      id: 'EmptyStateWithAction',
      title: 'Con accion',
      description:
        '`buttonText`, `buttonVariant` y `buttonAction` agregan un boton.',
      Component: EmptyStateWithAction,
    },
    {
      id: 'EmptyStateCompact',
      title: 'Compacto',
      description:
        '`imageClassName` reduce la ilustracion; `alt` nombra la imagen sin titulo.',
      Component: EmptyStateCompact,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#emptystate',
};
