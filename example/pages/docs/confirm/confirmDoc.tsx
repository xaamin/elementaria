import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ConfirmPlayground } from './ConfirmPlayground';
import { ConfirmBasic } from './examples/ConfirmBasic';
import { ConfirmCustomText } from './examples/ConfirmCustomText';
import { ConfirmWithContent } from './examples/ConfirmWithContent';

function textOrUndefined(value: unknown, fallback: string) {
  const text = String(value);

  if (!text || text === fallback) {
    return undefined;
  }

  return text;
}

const overlayBody = [
  'const [isOpen, setIsOpen] = useState(false);',
  '',
  'const close = () => {',
  '  setIsOpen(false);',
  '};',
].join('\n');

function playgroundProps(values: ControlValues) {
  return {
    title: String(values.title) || 'Confirmar',
    description: String(values.description) || undefined,
    confirmText: textOrUndefined(values.confirmText, 'Confirmar'),
    cancelText: textOrUndefined(values.cancelText, 'Cancelar'),
  };
}

function playgroundSource(values: ControlValues) {
  const confirm = jsxElement(
    'Confirm',
    {
      isOpen: { expression: 'isOpen' },
      ...playgroundProps(values),
      onConfirm: { expression: 'close' },
      onCancel: { expression: 'close' },
    },
    '',
    2,
  );

  return exampleSource(
    [
      "import { useState } from 'react';",
      '',
      "import { Button } from '@/components/ui/button';",
      "import { Confirm } from '@/components/ui/confirm';",
    ],
    [
      '<>',
      '  <Button onPress={() => setIsOpen(true)}>Abrir confirmacion</Button>',
      confirm,
      '</>',
    ].join('\n'),
    { body: overlayBody },
  );
}

export const confirmDoc: ComponentDoc = {
  slug: 'confirm',
  folder: 'confirm',
  name: 'Confirm',
  description:
    'Confirmacion binaria lista para usar: un `AlertDialog` de tamano `md` con titulo, descripcion y las acciones Cancelar y Confirmar. El consumidor controla la apertura y decide que hacer con cada respuesta.',
  importStatement: "import { Confirm } from '@/components/ui/confirm';",
  anatomy: '<Confirm />',
  playground: {
    controls: [
      { type: 'text', name: 'title', default: 'Eliminar registro' },
      {
        type: 'text',
        name: 'description',
        default: 'Esta accion no se puede deshacer.',
      },
      { type: 'text', name: 'confirmText', default: 'Confirmar' },
      { type: 'text', name: 'cancelText', default: 'Cancelar' },
    ],
    render: (values) => <ConfirmPlayground {...playgroundProps(values)} />,
    code: playgroundSource,
  },
  members: [
    {
      name: 'Confirm',
      propsType: 'ConfirmProps',
      description:
        'Dialogo de confirmacion. Compone `AlertDialog` con `Heading`, un cuerpo desplazable y dos `Button`; no expone subcomponentes.',
      defaults: { isOpen: 'false (cerrado)' },
      props: {
        isOpen: 'Apertura controlada. Solo `true` abre el dialogo.',
        title: 'Titulo del dialogo, dentro de un `Heading` de tamano `md`.',
        description:
          'Texto opcional dentro de un `Text` de tamano `sm`. Solo se muestra si es truthy.',
        children:
          'Contenido adicional bajo la descripcion, dentro del mismo cuerpo desplazable.',
        confirmText: 'Contenido del boton principal.',
        cancelText: 'Contenido del boton secundario (con borde).',
        onConfirm:
          'Se invoca al pulsar el boton de confirmacion. No cierra el dialogo ni espera promesas.',
        onCancel:
          'Se invoca al pulsar Cancelar, el backdrop, `Escape` (web) o el boton atras (Android). No cierra el dialogo por si solo.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div role="dialog" aria-modal="true" /> en la capa del OverlayProvider',
    },
    {
      platform: 'Android / iOS',
      output:
        '<View accessibilityViewIsModal /> en la capa del OverlayProvider',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Hereda la semantica de `AlertDialog`: rol `dialog` con `aria-modal="true"` en web y `accessibilityViewIsModal` en nativo.',
        'El titulo se renderiza como encabezado y ambas acciones son botones con su texto como nombre accesible.',
        'Teclado (web): `Escape` equivale a Cancelar y llama a `onCancel`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Es controlado: `onConfirm` y `onCancel` solo informan la respuesta; el consumidor cierra con `isOpen={false}`.',
        'No tiene `busy` ni `disabled` para sus botones. Para mostrar progreso o errores dentro del dialogo compone un `AlertDialog`.',
        'El tamano es fijo (`md`) y siempre cierra con backdrop y teclado.',
      ],
    },
  ],
  examples: [
    {
      id: 'ConfirmBasic',
      title: 'Basico',
      description:
        'Textos por defecto; cada respuesta actualiza el estado del consumidor y cierra el dialogo.',
      Component: ConfirmBasic,
    },
    {
      id: 'ConfirmCustomText',
      title: 'Textos de las acciones',
      description: '`confirmText` y `cancelText` describen la accion concreta.',
      Component: ConfirmCustomText,
    },
    {
      id: 'ConfirmWithContent',
      title: 'Con contenido',
      description:
        '`children` agrega detalle bajo la descripcion, por ejemplo los registros afectados.',
      Component: ConfirmWithContent,
    },
  ],
  guide: 'components/ui/docs/estados-y-superposiciones.md#confirm',
};
