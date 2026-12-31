/**
 * Enlaza registry/node_modules con las dependencias de esta app.
 *
 * Los componentes viven en ../registry, fuera de esta carpeta: sin el enlace,
 * Metro, Jest y TypeScript no encontrarían `react` y los demás paquetes que
 * importan. Git y el build del registro lo ignoran.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const example = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);
const link = path.join(example, '..', 'registry', 'node_modules');
const target = path.join(example, 'node_modules');

if (fs.lstatSync(link, { throwIfNoEntry: false })) {
  if (!fs.lstatSync(link).isSymbolicLink()) {
    throw new Error(`${link} existe y no es un enlace; revísalo y bórralo.`);
  }

  fs.unlinkSync(link);
}

// En Windows, `junction` no pide permisos de administrador
fs.symlinkSync(
  process.platform === 'win32'
    ? target
    : path.relative(path.dirname(link), target),
  link,
  'junction',
);
