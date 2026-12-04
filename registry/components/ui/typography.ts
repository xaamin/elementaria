/**
 * La escala tipográfica de los componentes: tamaño e interlineado de las
 * variables `--text-*` del tema (`global.css`). Un proyecto cambia la escala
 * redefiniendo esas variables, sin tocar los componentes.
 *
 * Las clases usan valores arbitrarios (`text-[length:var(--text-body)]`) y no
 * utilidades con nombre (`text-body`): `tailwind-merge` 1.x, que usan `cn` y
 * los `tva` de las primitivas, tomaría `text-body` por un color y borraría el
 * color del texto. Así se combinan como cualquier tamaño: una clase de tamaño
 * posterior (`text-lg`) las reemplaza, junto con su interlineado.
 *
 * No fijan el peso: el texto anidado lo hereda de su contenedor. Los
 * adaptadores cuya primitiva es un texto con un peso propio (como las celdas
 * de la tabla) declaran también el suyo.
 */

/** Contenido y controles: `Text`, valores de campos, celdas y opciones */
export const TEXT_BODY =
  'text-[length:var(--text-body)] leading-[var(--text-body-leading)]';

/** Etiquetas de campos y encabezados de tablas o acordeones */
export const TEXT_LABEL =
  'text-[length:var(--text-label)] leading-[var(--text-label-leading)]';

/** Texto secundario: ayudas, contadores y metadatos */
export const TEXT_CAPTION =
  'text-[length:var(--text-caption)] leading-[var(--text-caption-leading)]';

/** Títulos de modales, avisos, confirmaciones, pasos y estados vacíos */
export const TEXT_TITLE =
  'text-[length:var(--text-title)] leading-[var(--text-title-leading)]';

/** `Heading` sin `size` */
export const TEXT_HEADING =
  'text-[length:var(--text-heading)] leading-[var(--text-heading-leading)]';
