import { Accordion } from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { AccordionBasic } from './examples/AccordionBasic';
import { AccordionControlled } from './examples/AccordionControlled';
import { AccordionMultiple } from './examples/AccordionMultiple';
import { AccordionUnfilled } from './examples/AccordionUnfilled';

const sections = [
  {
    value: 'general',
    title: 'Informacion general',
    body: 'Datos del cliente.',
  },
  { value: 'detail', title: 'Detalle', body: 'Conceptos e importes.' },
];

function playgroundProps(values: ControlValues) {
  return {
    type: values.type === 'single' ? undefined : String(values.type),
    variant: values.variant === 'filled' ? undefined : String(values.variant),
    size: values.size === 'md' ? undefined : String(values.size),
    isCollapsible:
      values.isCollapsible === false ? { expression: 'false' } : undefined,
    isDisabled: values.isDisabled === true,
  };
}

function snippet(values: ControlValues) {
  const items = sections.map(({ value, title, body }) =>
    jsxElement(
      'Accordion.Item',
      { value },
      [
        jsxElement(
          'Accordion.Header',
          {},
          jsxElement(
            'Accordion.Trigger',
            {},
            jsxElement('Accordion.Title', {}, title),
          ),
        ),
        jsxElement('Accordion.Content', {}, jsxElement('Text', {}, body)),
      ].join('\n'),
    ),
  );

  return jsxElement(
    'Accordion',
    { ...playgroundProps(values), className: 'w-full' },
    items.join('\n'),
  );
}

export const accordionDoc: ComponentDoc = {
  slug: 'accordion',
  folder: 'accordion',
  name: 'Accordion',
  description:
    'Secciones que se expanden y contraen. Envuelve el acordeon de Gluestack y conserva la apariencia de v3: fondo `filled` o `unfilled`, tipografia en negrita y espaciado de cabeceras y contenido.',
  importStatement: "import { Accordion } from '@/components/ui/accordion';",
  anatomy: [
    '<Accordion>',
    '  <Accordion.Item>',
    '    <Accordion.Header>',
    '      <Accordion.Trigger>',
    '        <Accordion.Title />',
    '      </Accordion.Trigger>',
    '    </Accordion.Header>',
    '    <Accordion.Content />',
    '  </Accordion.Item>',
    '  <Accordion.Divider />',
    '</Accordion>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'type',
        options: ['single', 'multiple'],
        default: 'single',
      },
      {
        type: 'select',
        name: 'variant',
        options: ['filled', 'unfilled'],
        default: 'filled',
      },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      { type: 'boolean', name: 'isCollapsible', default: true },
      { type: 'boolean', name: 'isDisabled', default: false },
    ],
    render: (values) => {
      const { type, variant, size, isDisabled } = playgroundProps(values);

      return (
        <Accordion
          key={String(values.type)}
          type={type as 'single' | 'multiple' | undefined}
          variant={variant}
          size={size}
          isCollapsible={values.isCollapsible === true}
          isDisabled={isDisabled}
          className="w-full"
        >
          {sections.map(({ value, title, body }) => (
            <Accordion.Item
              key={value}
              value={`playground-${value}`}
            >
              <Accordion.Header>
                <Accordion.Trigger>
                  <Accordion.Title>{title}</Accordion.Title>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content>
                <Text>{body}</Text>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>
      );
    },
    code: (values) =>
      exampleSource(
        [
          "import { Accordion } from '@/components/ui/accordion';",
          "import { Text } from '@/components/ui/text';",
        ],
        snippet(values),
      ),
  },
  members: [
    {
      name: 'Accordion',
      propsType: 'AccordionProps',
      description:
        'Raiz. Administra que secciones estan abiertas y comparte `variant` y `size` con sus items y titulos.',
      defaults: {
        type: "'single'",
        isCollapsible: 'true',
        isDisabled: 'false',
      },
      props: {
        type: '`single` permite una seccion abierta a la vez; `multiple`, varias.',
        isCollapsible:
          'Con `type="single"`, `false` impide cerrar la seccion abierta pulsando su trigger.',
        defaultValue: 'Valores (`value` de los items) abiertos al montar.',
        value:
          'Valores abiertos en modo controlado; actualizalos en `onValueChange`.',
        onValueChange:
          'Recibe el arreglo de valores abiertos tras cada cambio.',
        isDisabled: 'Deshabilita todas las secciones.',
        variant:
          '`filled` (fondo blanco con sombra en la raiz y `bg-background-0` en los items) o `unfilled` (sin fondo).',
        size: 'Tamano de los titulos: sm `text-sm`, md `text-base`, lg `text-lg`.',
        className:
          'Clases de la raiz; reemplazan el valor por defecto. Usa `w-full` para ocupar el contenedor.',
        context: 'Uso interno de Gluestack; no lo uses.',
      },
    },
    {
      name: 'Accordion.Item',
      propsType: 'AccordionItemProps',
      description:
        'Seccion. Su `value` la identifica en `value`/`defaultValue`.',
      props: {
        value:
          'Identificador de la seccion. Tambien forma los `id` DOM del trigger y del contenido: usa valores unicos en la pagina.',
        children: '`Accordion.Header` y `Accordion.Content`.',
        isDisabled: 'Deshabilita solo esta seccion.',
        variant: 'Ignorado: el fondo se toma del `variant` de la raiz.',
      },
    },
    {
      name: 'Accordion.Header',
      propsType: 'AccordionHeaderProps',
      description:
        'Encabezado que contiene el trigger; en web es un `<h3>` sin margenes.',
    },
    {
      name: 'Accordion.Trigger',
      propsType: 'AccordionTriggerProps',
      description:
        'Boton que expande o contrae la seccion (`py-3 px-4`). Si `children` es un string lo envuelve en `Accordion.Title`.',
      props: {
        children:
          'Titulo de la seccion: un string o elementos como `Accordion.Title` e iconos.',
        isDisabled: 'Estado deshabilitado del trigger.',
        isExpanded: 'Estado visual; lo calcula el item.',
        isPressed: 'Estado visual; lo calcula la primitiva.',
        isHovered: 'Estado visual; lo calcula la primitiva.',
        isFocused: 'Estado visual; lo calcula la primitiva.',
        isFocusVisible: 'Estado visual; lo calcula la primitiva.',
        toggleItem: 'Uso interno de la primitiva.',
      },
    },
    {
      name: 'Accordion.Title',
      propsType: 'AccordionTitleProps',
      description:
        'Texto en negrita del trigger; su tamano lo define `size` de la raiz.',
      props: { size: 'Ignorado: usa `size` de la raiz.' },
    },
    {
      name: 'Accordion.Content',
      propsType: 'AccordionContentProps',
      description:
        'Contenido desplegable (`pt-1 pb-3 px-4`). Anima su altura y opacidad al abrir y cerrar.',
    },
    {
      name: 'Accordion.Divider',
      propsType: 'AccordionDividerProps',
      description: 'El `Divider` de la aplicacion, para separar secciones.',
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output:
        '<div> + <h3><button aria-expanded /></h3> + <div role="region" />',
    },
    {
      platform: 'Android / iOS',
      output: '<View> + <Pressable role="button" /> + <View />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Cada trigger tiene rol `button`, `aria-expanded` y `aria-controls` hacia su contenido, que es una `region` etiquetada por el trigger.',
        'En web el contenido colapsado se marca con `aria-hidden` e `inert`: no recibe foco ni lo leen los lectores de pantalla.',
        'Teclado (web): `Tab` recorre los triggers y `Enter` o `Espacio` abren o cierran la seccion.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'El contenido no se desmonta al colapsar: conserva su estado local entre aperturas.',
        'Sin `className`, la raiz usa `m-5 w-[90%] shadow-none`; pasa `className="w-full"` para ocupar el ancho del contenedor.',
        '`value`, `defaultValue` y `onValueChange` usan arreglos de strings tambien con `type="single"`.',
        'No incluye icono indicador; agregalo dentro de `Accordion.Trigger` si lo necesitas.',
      ],
    },
  ],
  examples: [
    {
      id: 'AccordionBasic',
      title: 'Acordeon basico',
      description:
        'Una seccion abierta a la vez, separadas con `Accordion.Divider`.',
      Component: AccordionBasic,
    },
    {
      id: 'AccordionMultiple',
      title: 'Varias abiertas',
      description:
        '`type="multiple"` con `defaultValue` abre varias secciones al montar; los triggers con texto crean su titulo.',
      Component: AccordionMultiple,
    },
    {
      id: 'AccordionControlled',
      title: 'Controlado',
      description:
        '`value` y `onValueChange` permiten expandir o contraer todo.',
      Component: AccordionControlled,
    },
    {
      id: 'AccordionUnfilled',
      title: 'Sin fondo',
      description: '`variant="unfilled"` y `size="sm"` para listas compactas.',
      Component: AccordionUnfilled,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#accordion',
};
