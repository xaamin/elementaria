import { Link } from '@/components/ui/link';

import { exampleSource, jsxElement } from '../snippet';
import type { ComponentDoc } from '../types';
import { ExternalLinkBasic } from './examples/ExternalLinkBasic';
import { LinkBasic } from './examples/LinkBasic';
import { LinkList } from './examples/LinkList';
import { LinkToAlias } from './examples/LinkToAlias';

export const linkDoc: ComponentDoc = {
  slug: 'link',
  folder: 'link',
  name: 'Link',
  description:
    'Enlace de texto con el color informativo de la aplicacion. `Link` usa la primitiva de Gluestack y abre su destino con el navegador o `Linking`; `ExternalLink` usa Expo Router y abre URLs externas en una pestana nueva o en el navegador integrado.',
  importStatement: "import { ExternalLink, Link } from '@/components/ui/link';",
  anatomy: [
    '<Link href="/ruta">Texto</Link>',
    '',
    '<ExternalLink href="https://...">',
    '  <Link.Text />',
    '</ExternalLink>',
  ].join('\n'),
  playground: {
    controls: [
      {
        type: 'select',
        name: 'href',
        options: ['/docs/button', '/docs/dropdown', '/docs/tabs'],
        default: '/docs/button',
      },
      { type: 'text', name: 'children', default: 'Ver componente' },
    ],
    render: (values) => (
      <Link href={String(values.href)}>
        {String(values.children) || 'Enlace'}
      </Link>
    ),
    code: (values) =>
      exampleSource(
        ["import { Link } from '@/components/ui/link';"],
        jsxElement(
          'Link',
          { href: String(values.href) },
          String(values.children) || 'Enlace',
        ),
      ),
  },
  members: [
    {
      name: 'Link',
      propsType: 'LinkProps',
      description:
        'Enlace de texto. Cuando `children` es un string lo envuelve en `Link.Text` y reenvia el destino a la primitiva. No es un wrapper de Expo Router.',
      props: {
        href: 'Destino. Solo se aplica cuando `children` es un string.',
        to: 'Alias de `href`; se usa cuando `href` no esta definido.',
        children:
          'Texto del enlace. Con elementos o fragmentos como hijos se pierden `href` y `to`: el enlace no navega.',
        className: 'Clases del contenedor pulsable.',
        target:
          'Se reenvia a la primitiva, pero react-native-web no lo aplica al `<a>`: no abre una pestana nueva. Usa `ExternalLink`.',
        rel: 'Se reenvia a la primitiva; react-native-web no lo aplica al `<a>`.',
      },
    },
    {
      name: 'Link.Text',
      propsType: 'LinkTextProps',
      description:
        'Texto subrayado con color `text-info-700` (y `info-600` al pasar el cursor). Util para dar estilo de enlace al contenido de `ExternalLink`.',
      defaults: { size: "'md'" },
      props: {
        size: 'Tamano de la tipografia: `2xs` a `6xl`.',
        bold: 'Texto en negrita.',
        italic: 'Texto en cursiva.',
        underline: 'Subrayado; la plantilla ya subraya por defecto.',
        strikeThrough: 'Texto tachado.',
        sub: 'Texto pequeno (`text-xs`).',
        highlight: 'Fondo resaltado.',
        isTruncated: 'Trunca el texto en una linea (solo web).',
        ref: 'Referencia al `Text`.',
      },
    },
    {
      name: 'ExternalLink',
      propsType: 'ExternalLinkProps',
      description:
        'El `Link` de Expo Router con `target="_blank"`. En web abre una pestana nueva; en Android e iOS cancela la navegacion y abre la URL con `WebBrowser.openBrowserAsync`.',
      props: {
        href: 'URL externa obligatoria (string).',
      },
    },
  ],
  platforms: [
    { platform: 'Web (Link)', output: '<a href="..." />' },
    { platform: 'Android / iOS (Link)', output: '<Pressable role="link" />' },
    {
      platform: 'Web (ExternalLink)',
      output: '<a href="..." target="_blank" />',
    },
    {
      platform: 'Android / iOS (ExternalLink)',
      output: '<Text role="link" />',
    },
  ],
  notes: [
    {
      title: 'Accesibilidad',
      items: [
        'Ambos se anuncian con rol `link`; el nombre accesible es su texto.',
        'Teclado (web): `Tab` enfoca el enlace y `Enter` lo sigue.',
        'Usa textos descriptivos ("Ver la documentacion de Button") en lugar de "aqui" o "mas".',
      ],
    },
    {
      title: 'Comportamiento',
      items: [
        '`Link` no usa Expo Router: en web el `<a>` hace una navegacion completa del documento y en nativo llama a `Linking.openURL(href)`, que no resuelve rutas relativas de la app. Para navegar dentro de la app usa el router desde `onPress`.',
        'Con hijos que no son un string, `Link` descarta `href` y `to`; no envuelvas el texto en `Link.Text` dentro de `Link`.',
        '`ExternalLink` reemplaza el `onPress` recibido por el suyo: un callback propio no se ejecuta.',
      ],
    },
  ],
  examples: [
    {
      id: 'LinkBasic',
      title: 'Enlace basico',
      description: 'Texto con `href`; se presenta con `Link.Text`.',
      Component: LinkBasic,
    },
    {
      id: 'LinkToAlias',
      title: 'Alias to',
      description: '`to` funciona como `href` cuando este no se indica.',
      Component: LinkToAlias,
    },
    {
      id: 'LinkList',
      title: 'Lista de enlaces',
      description: 'Enlaces generados desde un arreglo de destinos.',
      Component: LinkList,
    },
    {
      id: 'ExternalLinkBasic',
      title: 'Enlace externo',
      description:
        '`ExternalLink` abre la URL fuera de la app; `Link.Text` le da estilo de enlace.',
      Component: ExternalLinkBasic,
    },
  ],
  guide: 'components/ui/docs/acciones-y-navegacion.md#link-y-externallink',
};
