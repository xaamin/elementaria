import type { ComponentDoc } from '../types';
import { StatsBasic } from './examples/StatsBasic';
import { StatsFormatted } from './examples/StatsFormatted';
import { StatsInCard } from './examples/StatsInCard';

export const statsDoc: ComponentDoc = {
  slug: 'stats',
  folder: 'stats',
  name: 'Stats',
  description:
    'Fila de indicadores breves: cada elemento muestra un valor destacado sobre su etiqueta, separados por divisores verticales. Util en perfiles y resumenes.',
  importStatement: "import { Stats } from '@/components/ui/stats';",
  anatomy: "<Stats data={[{ label: 'Ventas', value: 128 }]} />",
  members: [
    {
      name: 'Stats',
      propsType: 'StatsProps',
      description:
        'Renderiza un `HStack` con un `VStack` centrado por elemento (valor en `font-medium` y etiqueta en `text-xs`) y un `Divider` vertical entre elementos.',
      props: {
        data: 'Arreglo de `Stat` (`{ label: string; value: string | number }`) en el orden en que se muestran. El valor se muestra tal cual: formatealo antes de pasarlo.',
      },
    },
  ],
  platforms: [
    {
      platform: 'Web',
      output: '<div> con <span /> por valor y <div role="separator" /> </div>',
    },
    {
      platform: 'Android / iOS',
      output: '<View> con <Text /> por valor y <View /> divisor </View>',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Se lee como texto en orden: valor y despues etiqueta de cada elemento.',
        'En web los divisores se anuncian con rol `separator`; en nativo no tienen rol.',
        'Usa etiquetas que expliquen el valor sin depender del contexto visual.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'No recibe `className`, callbacks ni estados de carga o vacio: con `data` vacio no muestra nada.',
        'No da formato numerico ni monetario; usa `Intl.NumberFormat` en el consumidor.',
        'No hace scroll ni cambia a columnas en movil: limita el numero de elementos y la longitud de las etiquetas.',
        'Las clases `text-dark` y `font-roboto` de sus textos no corresponden a tokens del tema; el color efectivo es el de `Text` (`text-foreground`).',
      ],
    },
  ],
  examples: [
    {
      id: 'StatsBasic',
      title: 'Basico',
      description: 'Tres indicadores numericos con su etiqueta.',
      Component: StatsBasic,
    },
    {
      id: 'StatsFormatted',
      title: 'Valores con formato',
      description: 'Moneda y porcentaje formateados con `Intl.NumberFormat`.',
      Component: StatsFormatted,
    },
    {
      id: 'StatsInCard',
      title: 'Dentro de una tarjeta',
      description: 'Composicion con `Card` para un resumen de perfil.',
      Component: StatsInCard,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#stats',
};
