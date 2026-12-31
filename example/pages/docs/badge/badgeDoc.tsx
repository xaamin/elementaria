import { Badge, type BadgeProps } from '@/components/ui/badge';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc, ControlValues } from '../types';
import { BadgeCount } from './examples/BadgeCount';
import { BadgeOutline } from './examples/BadgeOutline';
import { BadgePill } from './examples/BadgePill';
import { BadgeVariants } from './examples/BadgeVariants';
import { BadgeWithIcon } from './examples/BadgeWithIcon';

const variants = [
  'success',
  'warning',
  'danger',
  'info',
  'primary',
  'secondary',
  'light',
  'dark',
] as const;

function playgroundProps(values: ControlValues) {
  return {
    variant: String(values.variant) as BadgeProps['variant'],
    outline: values.outline === true,
    pill: values.pill === true,
    size: values.size === 'md' ? undefined : String(values.size),
  };
}

export const badgeDoc: ComponentDoc = {
  slug: 'badge',
  folder: 'badge',
  name: 'Badge',
  description:
    'Etiqueta breve de estado o categoria, como "Pagada" o "Pendiente". Traduce `variant` a los colores semanticos del tema y envuelve automaticamente un texto simple.',
  importStatement: "import { Badge } from '@/components/ui/badge';",
  anatomy: ['<Badge>', '  <Badge.Icon />', '  <Badge.Text />', '</Badge>'].join(
    '\n',
  ),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'variant',
        options: variants,
        default: 'success',
      },
      {
        type: 'select',
        name: 'size',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      { type: 'boolean', name: 'outline', default: false },
      { type: 'boolean', name: 'pill', default: false },
      { type: 'text', name: 'children', default: 'Pagada' },
    ],
    render: (values) => (
      <Badge {...playgroundProps(values)}>
        {String(values.children) || 'Badge'}
      </Badge>
    ),
    code: (values) =>
      exampleSource(
        ["import { Badge } from '@/components/ui/badge';"],
        jsxElement(
          'Badge',
          playgroundProps(values),
          String(values.children) || 'Badge',
        ),
      ),
  },
  members: [
    {
      name: 'Badge',
      propsType: 'BadgeProps',
      description:
        'Contenedor de fila (`flex-row`) con la insignia dentro. Calcula el fondo, el borde y el color del texto segun `variant` y los comparte con `Badge.Text` y `Badge.Icon`.',
      defaults: { size: "'md'" },
      props: {
        variant:
          'Color: `primary`, `secondary`, `success`, `warning` e `info` usan su color; `danger` usa el rojo de error; `light` y `dark` son superficies fijas que no cambian con el modo oscuro; sin valor usa el acento (`muted`).',
        outline:
          'Agrega un borde del mismo color; conserva el fondo claro de la variante.',
        pill: 'Esquinas completamente redondeadas (`rounded-full`); sin `pill` usa `rounded-sm`.',
        size: 'Escala del texto, el padding y el icono: `sm` (`text-2xs`, `px-1.5 py-0`, icono 10 px), `md` (`text-xs`, `px-2 py-0.5`, icono 12 px) o `lg` (`text-sm`, `px-2.5 py-1`, icono 14 px). Otro valor usa `md`.',
        children:
          'Contenido. Un string se envuelve en `Badge.Text`; numeros, iconos o contenido mixto deben componerse con `Badge.Text` y `Badge.Icon`.',
        className:
          'Clases de la insignia (fondo, borde, espaciado); se combinan con las calculadas.',
        containerClassName:
          'Clases del contenedor exterior, por ejemplo para alinearlo o darle margen.',
      },
    },
    {
      name: 'Badge.Text',
      propsType: 'BadgeTextProps',
      description:
        'Texto de la insignia (sin mayusculas forzadas). Hereda el color y el tamano del badge; `className` puede reemplazarlos.',
      props: {
        size: 'Tamano del texto (`sm`, `md` o `lg`); por defecto el `size` del badge.',
        bold: 'Se acepta por compatibilidad sin efecto; usa `className="font-medium"`.',
        italic: 'Se acepta por compatibilidad sin efecto.',
        underline: 'Se acepta por compatibilidad sin efecto.',
        strikeThrough: 'Se acepta por compatibilidad sin efecto.',
        highlight: 'Se acepta por compatibilidad sin efecto.',
        isTruncated: 'Se acepta por compatibilidad sin efecto.',
        sub: 'Se acepta por compatibilidad sin efecto.',
      },
    },
    {
      name: 'Badge.Icon',
      propsType: 'BadgeIconProps',
      description:
        'Icono que hereda el color de la variante y el tamano del badge (12 px, `h-3 w-3`, en `md`). Recibe en `as` un icono de `@/components/ui/icon`.',
      defaults: { size: 'el `size` del badge' },
      props: {
        as: 'Componente del icono, por ejemplo `CheckCircleIcon`.',
        size: 'Un numero fija el tamano en pixeles; `sm`, `md` o `lg` usan la escala del badge; otro nombre usa el tamano del badge.',
        className: 'Clases del icono; se combinan con el color de la variante.',
        color: 'Color del icono (`currentColor` del trazo).',
        fill: 'Color de relleno del SVG.',
        stroke: 'Color del trazo del SVG.',
        height: 'Alto en pixeles.',
        width: 'Ancho en pixeles.',
      },
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div><div>{texto}</div></div>' },
    {
      platform: 'Android / iOS',
      output: '<View><View><Text /></View></View>',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No es interactivo ni tiene rol: se lee como el texto que contiene.',
        'No expone `accessibilityLabel`; incluye siempre texto visible y no dependas solo del color o del icono para comunicar el estado.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Para un badge rojo usa `variant="danger"`; para un borde usa el booleano `outline`.',
        'Solo un string se envuelve automaticamente. Un numero como hijo directo no se envuelve en `Text` y falla en nativo: usa `<Badge.Text>{cantidad}</Badge.Text>`.',
        'Con icono y texto agrega separacion con `className="gap-1"`.',
        'Su contrato no declara `ref` ni props de `View` como `accessibilityLabel` o `testID`.',
      ],
    },
  ],
  examples: [
    {
      id: 'BadgeVariants',
      title: 'Variantes',
      description: 'Colores semanticos para estados de un documento.',
      Component: BadgeVariants,
    },
    {
      id: 'BadgeOutline',
      title: 'Outline',
      description: '`outline` agrega un borde del color de la variante.',
      Component: BadgeOutline,
    },
    {
      id: 'BadgePill',
      title: 'Pill',
      description:
        '`pill` redondea completamente las esquinas; se combina con `outline`.',
      Component: BadgePill,
    },
    {
      id: 'BadgeWithIcon',
      title: 'Con icono',
      description: 'Composicion con `Badge.Icon` y `Badge.Text`.',
      Component: BadgeWithIcon,
    },
    {
      id: 'BadgeCount',
      title: 'Contador',
      description: 'Los numeros se envuelven explicitamente en `Badge.Text`.',
      Component: BadgeCount,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#badge',
};
