import { Stepper, type Step } from '@/components/ui/stepper';
import { VStack } from '@/components/ui/vstack';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { StepperActiveLabel } from './examples/StepperActiveLabel';
import { StepperBasic } from './examples/StepperBasic';
import { StepperControlled } from './examples/StepperControlled';
import { StepperRequest } from './examples/StepperRequest';
import { StepperValidation } from './examples/StepperValidation';
import { StepperVertical } from './examples/StepperVertical';

const steps: Step[] = [
  { id: 'data', title: 'Datos', description: 'Informacion de contacto' },
  { id: 'payment', title: 'Pago', description: 'Metodo de pago' },
  { id: 'confirm', title: 'Confirmar', description: 'Revision final' },
];

const stepsSource = [
  'const steps: Step[] = [',
  "  { id: 'data', title: 'Datos', description: 'Informacion de contacto' },",
  "  { id: 'payment', title: 'Pago', description: 'Metodo de pago' },",
  "  { id: 'confirm', title: 'Confirmar', description: 'Revision final' },",
  '];',
].join('\n');

type Orientation = 'horizontal' | 'vertical';

type LabelPlacement = 'bottom' | 'active-bottom';

type MobileIndicator = 'circles' | 'progress';

function playgroundProps(values: ControlValues) {
  return {
    orientation:
      values.orientation === 'horizontal'
        ? undefined
        : String(values.orientation),
    labelPlacement:
      values.labelPlacement === 'bottom'
        ? undefined
        : String(values.labelPlacement),
    mobileIndicator:
      values.mobileIndicator === 'circles'
        ? undefined
        : String(values.mobileIndicator),
    allowStepSelect:
      values.allowStepSelect === false ? { expression: 'false' } : undefined,
    showControls:
      values.showControls === false ? { expression: 'false' } : undefined,
    hideDescriptions: values.hideDescriptions === true,
  };
}

export const stepperDoc: ComponentDoc = {
  slug: 'stepper',
  folder: 'stepper',
  name: 'Stepper',
  description:
    'Flujo por pasos con indicador numerado, contenido del paso activo y botones Anterior / Siguiente. Admite modo controlado, validacion asincrona antes de avanzar y orientacion horizontal o vertical.',
  importStatement:
    "import { Stepper, type Step } from '@/components/ui/stepper';",
  anatomy: [
    '<Stepper',
    '  steps={[{ id, title, description?, content?, disabled? }]}',
    '  onBeforeNext={validate}',
    '  onComplete={save}',
    '/>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'orientation',
        options: ['horizontal', 'vertical'],
        default: 'horizontal',
      },
      {
        type: 'select',
        name: 'labelPlacement',
        options: ['bottom', 'active-bottom'],
        default: 'bottom',
      },
      {
        type: 'select',
        name: 'mobileIndicator',
        options: ['circles', 'progress'],
        default: 'circles',
      },
      { type: 'boolean', name: 'allowStepSelect', default: true },
      { type: 'boolean', name: 'showControls', default: true },
      { type: 'boolean', name: 'hideDescriptions', default: false },
    ],
    render: (values) => {
      const { orientation, labelPlacement, mobileIndicator, hideDescriptions } =
        playgroundProps(values);

      return (
        <VStack className="w-full">
          <Stepper
            steps={steps}
            orientation={orientation as Orientation | undefined}
            labelPlacement={labelPlacement as LabelPlacement | undefined}
            mobileIndicator={mobileIndicator as MobileIndicator | undefined}
            allowStepSelect={values.allowStepSelect === true}
            showControls={values.showControls === true}
            hideDescriptions={hideDescriptions}
            nextLabel="Siguiente"
            previousLabel="Anterior"
            completeLabel="Completar"
          />
        </VStack>
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Stepper, type Step } from '@/components/ui/stepper';"],
        jsxElement('Stepper', {
          steps: { expression: 'steps' },
          ...playgroundProps(values),
          nextLabel: 'Siguiente',
          previousLabel: 'Anterior',
          completeLabel: 'Completar',
        }),
        { preamble: stepsSource },
      ),
  },
  members: [
    {
      name: 'Stepper',
      propsType: 'StepperProps',
      description:
        'Componente completo: indicador de pasos, contenido del paso activo y controles. Cada entrada de `steps` es un `Step` con `id` unico, `title`, y opcionalmente `description`, `content` y `disabled`.',
      props: {
        steps:
          'Pasos del flujo. `id` identifica el contenido; `disabled` lo omite al navegar y bloquea su encabezado.',
        activeStep:
          'Indice base cero del paso activo en modo controlado. Actualizalo desde `onStepChange` y mantenlo dentro del arreglo.',
        defaultActiveStep: 'Indice inicial en modo no controlado.',
        onStepChange:
          'Recibe el indice del nuevo paso al navegar; no se invoca al montar.',
        onBeforeNext:
          'Se ejecuta con el indice actual antes de avanzar o completar. Devolver `false` (o una promesa que resuelve `false`) impide continuar.',
        onComplete:
          'Se invoca al pulsar el boton final tras `onBeforeNext`. Admite promesa; no reinicia el Stepper.',
        orientation:
          '`horizontal`: indicador arriba y contenido debajo. `vertical`: indicador en un tercio del ancho y contenido a la derecha.',
        allowStepSelect:
          'Permite elegir cualquier paso habilitado pulsando su encabezado. Con `false` solo se navega con los botones.',
        showControls: 'Muestra los botones Anterior y Siguiente / Completar.',
        nextLabel: 'Texto del boton para avanzar.',
        previousLabel: 'Texto del boton para retroceder.',
        completeLabel: 'Texto del boton en el ultimo paso.',
        hideDescriptions: 'Oculta las descripciones del indicador.',
        className: 'Clases del contenedor.',
        mobileIndicator:
          'Indicador horizontal en ventanas de menos de 640px: `circles` (circulos compactos) o `progress` (barra con porcentaje).',
        labelPlacement:
          '`bottom`: titulo bajo cada circulo. `active-bottom`: solo circulos y, debajo, el titulo del paso activo.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div> + <button aria-label="Paso n: titulo" /> por paso',
    },
    {
      platform: 'Android / iOS',
      output: '<View> + <Pressable role="button" /> por paso',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Cada circulo es un boton con nombre "Paso n: titulo" y estado `selected` en el paso activo.',
        'Los encabezados que no se pueden elegir (paso activo, deshabilitado o con `allowStepSelect={false}`) quedan deshabilitados.',
        'Los botones Anterior y Siguiente se deshabilitan en el primer paso y mientras hay una validacion pendiente.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Mientras `onBeforeNext` u `onComplete` estan pendientes se bloquean botones y encabezados; no se muestra un indicador de carga.',
        'Siguiente y Anterior omiten los pasos deshabilitados. `onBeforeNext` no se ejecuta al retroceder ni al pulsar un encabezado.',
        'Solo se monta el `content` del paso activo: guarda en el padre los valores que deban sobrevivir al cambio de paso.',
        'Los rechazos de los callbacks no se capturan: maneja y presenta los errores en el consumidor.',
        'Las etiquetas por defecto estan en ingles (`Next`, `Previous`, `Complete`): indica `nextLabel`, `previousLabel` y `completeLabel`.',
        'El modo compacto depende del ancho de la ventana (menos de 640px), no del contenedor.',
        'Los controles son `Button`: Anterior y Siguiente usan la variante `outline` y Completar la variante `primary`, de modo que la etiqueta contrasta con su fondo en modo claro y oscuro.',
      ],
    },
  ],
  examples: [
    {
      id: 'StepperBasic',
      title: 'Flujo basico',
      description:
        'Pasos con titulo, descripcion y contenido en modo no controlado.',
      Component: StepperBasic,
    },
    {
      id: 'StepperValidation',
      title: 'Validacion asincrona',
      description:
        '`onBeforeNext` espera una validacion y devuelve `false` para impedir el avance; `allowStepSelect={false}` obliga a usar Siguiente.',
      Component: StepperValidation,
    },
    {
      id: 'StepperControlled',
      title: 'Controlado',
      description:
        '`activeStep` y `onStepChange` mantienen el paso en el estado del consumidor.',
      Component: StepperControlled,
    },
    {
      id: 'StepperVertical',
      title: 'Vertical',
      description:
        '`orientation="vertical"`; el paso `disabled` se omite al navegar.',
      Component: StepperVertical,
    },
    {
      id: 'StepperActiveLabel',
      title: 'Etiqueta del paso activo',
      description:
        '`labelPlacement="active-bottom"` muestra solo el titulo activo; en pantallas pequenas `mobileIndicator="progress"` usa una barra.',
      Component: StepperActiveLabel,
    },
    {
      id: 'StepperRequest',
      title: 'Validacion y peticion por paso',
      description:
        'Combina `useValidator` con reglas por paso y una peticion HTTP cancelable en `onBeforeNext`: muestra el progreso, permite reintentar tras un error y aborta la peticion al desmontar.',
      Component: StepperRequest,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#stepper',
};
