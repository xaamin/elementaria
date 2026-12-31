import { Button, type ButtonVariant } from '@/components/ui/button';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { ButtonBlock } from './examples/ButtonBlock';
import { ButtonDisabled } from './examples/ButtonDisabled';
import { ButtonIconOnly } from './examples/ButtonIconOnly';
import { ButtonLoading } from './examples/ButtonLoading';
import { ButtonOutline } from './examples/ButtonOutline';
import { ButtonPresentations } from './examples/ButtonPresentations';
import { ButtonSizes } from './examples/ButtonSizes';
import { ButtonVariants } from './examples/ButtonVariants';
import { ButtonWithIcon } from './examples/ButtonWithIcon';

const variants = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
  'neutral',
  'outline',
  'link',
  'ghost',
] as const;

function playgroundProps(values: ControlValues) {
  return {
    variant:
      values.variant === 'primary'
        ? undefined
        : (values.variant as ButtonVariant),
    size: values.size === 'md' ? undefined : String(values.size),
    outline: values.outline === true,
    block: values.block === true,
    disabled: values.disabled === true,
    indeterminate: values.indeterminate === true,
  };
}

export const buttonDoc: ComponentDoc = {
  slug: 'button',
  folder: 'button',
  name: 'Button',
  description:
    'Accion principal de formularios, dialogos y listados. Traduce `variant` y `outline` a la paleta de la aplicacion y agrupa automaticamente el texto de sus hijos.',
  importStatement: "import { Button } from '@/components/ui/button';",
  anatomy: [
    '<Button>',
    '  <Button.Icon />',
    '  <Button.Text />',
    '</Button>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'variant',
        options: variants,
        default: 'primary',
      },
      {
        type: 'select',
        name: 'size',
        options: ['xs', 'sm', 'md', 'lg', 'xl'],
        default: 'md',
      },
      { type: 'boolean', name: 'outline', default: false },
      { type: 'boolean', name: 'block', default: false },
      { type: 'boolean', name: 'disabled', default: false },
      { type: 'boolean', name: 'indeterminate', default: false },
      { type: 'text', name: 'children', default: 'Guardar' },
    ],
    render: (values) => {
      const { variant, size, ...flags } = playgroundProps(values);

      // `Button` adds `self-start` to its root; `self-center` centers it
      // vertically in the preview without changing the snippet.
      return (
        <Button
          className="self-center"
          variant={variant}
          size={size as 'xs' | 'sm' | 'md' | 'lg' | 'xl' | undefined}
          {...flags}
        >
          {String(values.children) || 'Boton'}
        </Button>
      );
    },
    code: (values) =>
      exampleSource(
        ["import { Button } from '@/components/ui/button';"],
        jsxElement(
          'Button',
          {
            ...playgroundProps(values),
            onPress: { expression: '() => {}' },
          },
          String(values.children) || 'Boton',
        ),
      ),
  },
  members: [
    {
      name: 'Button',
      propsType: 'ButtonProps',
      description:
        'Raiz pulsable. Envuelve el `Button` de Gluestack, calcula sus clases de color, forma y tamano y bloquea el handler mientras esta deshabilitado o cargando.',
      defaults: { size: "'md' (h-14)" },
      props: {
        children:
          'Contenido. Si todos los hijos son texto o numeros se agrupan en un `Button.Text`; en contenido mixto se envuelve cada texto.',
        variant:
          'Color y presentacion: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `dark`, `light`, `link`, `ghost` u `outline` (tipo `ButtonVariant`).',
        outline:
          'Presentacion con borde y fondo transparente. Ignorado con `link`.',
        size: 'Altura del boton: xs `h-10`, sm `h-12`, md `h-14`, lg `h-16`, xl `h-[72px]`. No ajusta la tipografia.',
        disabled: 'Deshabilita el boton y bloquea `onPress`/`onClick`.',
        isDisabled:
          'Se reenvia a la primitiva y sobrescribe el calculo de `disabled`; preferir `disabled`.',
        indeterminate:
          'Muestra un spinner antes de los hijos y bloquea la accion; util mientras se envia una peticion.',
        block: 'Ocupa todo el ancho disponible (`w-full`).',
        rounded:
          'Radio de las esquinas: `true` aplica `rounded-full`; `none`, `sm`, `md`, `lg`, `xl`, `2xl` o `full` aplican la clase respectiva. Sin valor, `rounded-lg`.',
        icon: 'Boton cuadrado para un solo icono: ancho igual a la altura, sin padding. Tiene prioridad sobre `block`. No agrega un icono.',
        accessibilityLabel:
          'Nombre accesible. Obligatorio en la practica para botones solo con icono.',
        className: 'Clases de la raiz; se combinan con las calculadas.',
        autoFocus: 'Marca el estado `isFocused`; no enfoca el elemento DOM.',
        isFocused: 'Estado de foco reenviado a la primitiva.',
        onPress: 'Callback sin argumentos al pulsar.',
        onClick:
          'Callback adicional invocado despues de `onPress`, sin evento. Usar solo uno de los dos.',
        href: 'Se reenvia a la primitiva; no navega con Expo Router.',
        type: 'Se reenvia a la primitiva; no envia formularios por si solo.',
        ref: 'Referencia a la raiz pulsable.',
      },
    },
    {
      name: 'Button.Text',
      propsType: 'ButtonTextProps',
      description:
        'Texto del boton; hereda el color de la variante. Solo es necesario en contenido compuesto con iconos.',
      props: { size: 'Tamano de la tipografia de la plantilla.' },
    },
    {
      name: 'Button.Icon',
      propsType: 'ButtonIconProps',
      description:
        'Icono del boton; hereda el color de la variante. Recibe en `as` un icono de `@/components/ui/icon`.',
      props: {
        as: 'Componente del icono, por ejemplo `AddIcon`.',
        size: 'Tamano del icono de la plantilla.',
        fill: 'Color de relleno del SVG.',
        stroke: 'Color del trazo del SVG.',
        height: 'Alto en pixeles.',
        width: 'Ancho en pixeles.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<button type="button" />' },
    { platform: 'Android / iOS', output: '<Pressable />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se anuncia con rol `button`; el nombre accesible es su texto visible.',
        'En botones solo con icono declara `accessibilityLabel`.',
        'Teclado (web): `Tab` / `Shift + Tab` mueven el foco y `Enter` o `Espacio` ejecutan la accion.',
        'Con `disabled` o `indeterminate` el boton queda deshabilitado para la tecnologia asistiva.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No espera promesas, no captura errores ni hace debounce: el consumidor controla el doble envio, por ejemplo con `indeterminate`.',
        'Si se pasan `onPress` y `onClick`, se ejecutan ambos en ese orden.',
        'Para navegar usa `Link` o el router desde `onPress`; `href` no navega por si solo.',
      ],
    },
  ],
  examples: [
    {
      id: 'ButtonVariants',
      title: 'Variantes',
      description:
        'Colores disponibles: relleno solido en `primary` y `danger`, tintado en las demas.',
      Component: ButtonVariants,
    },
    {
      id: 'ButtonOutline',
      title: 'Outline',
      description: '`outline` conserva el color de la variante con borde.',
      Component: ButtonOutline,
    },
    {
      id: 'ButtonPresentations',
      title: 'Presentaciones',
      description:
        '`outline`, `ghost` y `link` usan el color neutro y cambian la forma.',
      Component: ButtonPresentations,
    },
    {
      id: 'ButtonSizes',
      title: 'Tamanos',
      description:
        '`size` cambia la altura, de `xs` (`h-10`) a `xl` (`h-[72px]`); no ajusta la tipografia.',
      Component: ButtonSizes,
    },
    {
      id: 'ButtonWithIcon',
      title: 'Con icono',
      description: 'Composicion con `Button.Icon` y `Button.Text`.',
      Component: ButtonWithIcon,
    },
    {
      id: 'ButtonIconOnly',
      title: 'Solo icono',
      description:
        '`icon` crea un boton cuadrado y `rounded` lo vuelve circular; `accessibilityLabel` le da nombre.',
      Component: ButtonIconOnly,
    },
    {
      id: 'ButtonLoading',
      title: 'Estado de carga',
      description: '`indeterminate` muestra un spinner y bloquea la accion.',
      Component: ButtonLoading,
    },
    {
      id: 'ButtonDisabled',
      title: 'Deshabilitado',
      description:
        '`disabled` atenua el boton y bloquea `onPress`/`onClick` en cualquier variante.',
      Component: ButtonDisabled,
    },
    {
      id: 'ButtonBlock',
      title: 'Ancho completo',
      description: '`block` ocupa todo el ancho del contenedor.',
      Component: ButtonBlock,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#button',
};
