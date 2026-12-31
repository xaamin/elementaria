import type { ComponentDoc } from '../types';
import { CenterBasic } from './examples/CenterBasic';
import { CenterEmpty } from './examples/CenterEmpty';
import { CenterIcon } from './examples/CenterIcon';

export const centerDoc: ComponentDoc = {
  slug: 'center',
  folder: 'center',
  name: 'Center',
  description:
    'Contenedor que centra a sus hijos en ambos ejes con `justify-center items-center`. Util para iconos, estados vacios y areas de tamano fijo.',
  importStatement: "import { Center } from '@/components/ui/center';",
  anatomy: '<Center />',
  members: [
    {
      name: 'Center',
      propsType: 'CenterProps',
      description:
        'Contenedor de la plantilla de Gluestack. Acepta las props de `View` de React Native; en web las traduce a atributos DOM (`testID` a `data-testid`).',
    },
  ],
  platforms: [
    { platform: 'Web', output: '<div />' },
    { platform: 'Android / iOS', output: '<View />' },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'No tiene rol ni nombre accesible por defecto: solo dispone a sus hijos.',
        'Los iconos centrados son decorativos; si forman una accion, usa `Button` o `Pressable` con `accessibilityLabel`.',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        'Las clases propias se combinan con `justify-center items-center`; en web la base agrega ademas `flex flex-col relative z-0`.',
        'Centra dentro de su propio tamano: para centrar en un area define su alto y ancho (`h-32`, `flex-1`, `w-full`...).',
        'La direccion es columna; varios hijos se apilan verticalmente y se separan con `gap-*`.',
      ],
    },
  ],
  examples: [
    {
      id: 'CenterBasic',
      title: 'Basico',
      description: 'Centra el contenido en un area de tamano fijo.',
      Component: CenterBasic,
    },
    {
      id: 'CenterIcon',
      title: 'Iconos',
      description: 'Contenedores circulares con el icono centrado.',
      Component: CenterIcon,
    },
    {
      id: 'CenterEmpty',
      title: 'Estado vacio',
      description: 'Varios hijos se apilan centrados y se separan con `gap`.',
      Component: CenterEmpty,
    },
  ],
  guide: 'components/ui/docs/layout-y-contenido.md#primitivas-de-disposicion',
};
