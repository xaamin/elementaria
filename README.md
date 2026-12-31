# Elementaria

Componentes UI para Expo y React Native (NativeWind 5, Tailwind 4 y Gluestack v5)
que **se copian a tu proyecto como código fuente**, al estilo de `gluestack-ui add`
o shadcn. No es una dependencia compilada: los archivos quedan en tu repositorio y
puedes editarlos; el CLI te avisa cuando difieren del registro.

## Uso

El paquete no se publica en npm; se ejecuta desde GitHub fijando un tag:

```bash
npx github:xaamin/elementaria#v0.2.1 init
npx github:xaamin/elementaria#v0.2.1 add button modal form
```

Recomendado: un script en el `package.json` del proyecto para fijar la versión.

```json
{ "scripts": { "ui": "npx github:xaamin/elementaria#v0.2.1" } }
```

```bash
npm run ui -- add datatable
npm run ui -- diff
```

Si el repositorio es privado, `npx` usa tus credenciales de git (SSH o helper de HTTPS).

### Comandos

| Comando             | Descripción                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `init`              | Crea `elementaria.json`, copia la base y el tema, e inserta el bloque del tema en `global.css`.      |
| `add <items...>`    | Copia items con sus dependencias e instala los paquetes que falten. Primitivas: `z/<nombre>`.        |
| `update [items...]` | Vuelve a sincronizar los items instalados con la versión del tag en ejecución.                       |
| `diff [items...]`   | Compara los archivos locales con el registro. Sale con código 1 si hay diferencias.                  |
| `list`              | Lista los items (✓ = instalado).                                                                     |

Opciones: `--cwd`, `--overwrite`, `-y/--yes`, `--dry-run`, `--no-install`, `--summary` (diff),
y para `init`: `--components <dir>`, `--alias <alias>`, `--css <archivo>`.

### Archivos modificados localmente

- Archivo inexistente: se copia.
- Archivo sin cambios locales desde la última instalación: se actualiza sin preguntar.
- Archivo modificado localmente: se muestra el diff y se pregunta. Con `-y` se conserva; con
  `--overwrite` se reemplaza. Nunca se hacen merges automáticos.

`elementaria.json` guarda el hash de cada archivo instalado para distinguir
"lo modifiqué yo" de "cambió en el registro".

## Requisitos del proyecto

- Expo con `metro.config.js` usando `withNativewind` y `postcss.config.mjs` con `@tailwindcss/postcss`.
- Alias para la carpeta de componentes (por defecto `@/components` → `components/`).
- El layout raíz importa `global.css` y envuelve la app con `UIThemeProvider` (`components/ui/theme`).

`init` comprueba estos puntos y avisa; no modifica configuraciones ajenas.

## Notificaciones

`useToaster` es opcional: `init` no lo instala. Agrégalo y monta su proveedor
una vez en el layout raíz, por fuera de `UIThemeProvider` para que los drawers y
modales también puedan notificar:

```bash
npm run ui -- add toaster
```

```tsx
import { UIThemeProvider } from '@/components/ui/theme';
import { ToasterProvider } from '@/components/ui/toaster';

<ToasterProvider>
  <UIThemeProvider mode="light">{children}</UIThemeProvider>
</ToasterProvider>;
```

Hasta la v0.2.0 `UIThemeProvider` montaba `ToasterProvider`. Si tu proyecto usa
`useToaster`, agrega el proveedor al actualizar; sin él, `useToaster` lanza un error.

## Textos e idioma

Los componentes traen en inglés el texto que muestran o anuncian por su cuenta
(valores por defecto de botones y `placeholder`, nombres accesibles, errores) y
el locale de las fechas (`en-US`). No dependen de ninguna librería de idiomas:
pasa los tuyos con `setElementariaLang` al iniciar la app y cada vez que cambie
su idioma. Los que no pases siguen en inglés, y las props de cada componente
(`placeholder`, `cancelText`...) tienen prioridad.

```ts
import { setElementariaLang } from '@/components/lib/elementariaLang';

setElementariaLang({
  locale: 'es-MX',
  cancel: 'Cancelar',
  confirm: 'Confirmar',
  removeFile: (name) => `Eliminar ${name}`,
});
```

La lista completa está en el tipo `ElementariaTexts`; los textos con datos son
funciones. Los componentes los leen con `useElementariaLang()` y se vuelven a
pintar cuando cambian.

## Tipografía

Los componentes no fijan tamaños de texto: usan la escala del tema, unas
variables CSS del bloque de `global.css`.

| Variable (tamaño / interlineado)            | Valor   | Uso                                                         |
| ------------------------------------------- | ------- | ----------------------------------------------------------- |
| `--text-body` / `--text-body-leading`       | 14/20px | `Text`, valores de campos, celdas, opciones y enlaces       |
| `--text-label` / `--text-label-leading`     | 14/20px | etiquetas de campos y encabezados de tablas o acordeones    |
| `--text-caption` / `--text-caption-leading` | 12/16px | texto secundario                                            |
| `--text-title` / `--text-title-leading`     | 18/28px | títulos de modales, confirmaciones, avisos y estados vacíos |
| `--text-heading` / `--text-heading-leading` | 20/28px | `Heading` sin `size`                                        |

Para cambiar la escala de tu proyecto, redefine las variables **fuera** del
bloque `elementaria:theme` (lo de adentro pertenece al registro y `update` lo
reemplaza). Todos los componentes la siguen sin configurar nada más:

```css
/* después de elementaria:theme:end */
@layer theme {
  :root {
    --text-body: 16px;
    --text-body-leading: 24px;
    --text-label: 16px;
    --text-label-leading: 24px;
  }
}
```

En tus pantallas, usa `Text` sin `size` para el texto normal: así sigue la
escala. Un `size` explícito (`size="md"`) o una clase de tamaño (`text-lg`)
fija un tamaño que ya no cambia con ella. En un componente propio, usa las
clases de `@/components/ui/typography` (`TEXT_BODY`, `TEXT_LABEL`...): son
valores arbitrarios sobre esas variables, porque `tailwind-merge` 1.x tomaría
una utilidad como `text-body` por un color. Los detalles están en
[docs/tema.md](docs/tema.md#escala-tipografica).

## Estructura del registro

```
registry/
  components/
    cn.ts, hooks/, lib/            base
    ui/<componente>/               componentes con contrato propio (props congeladas)
    ui/theme/, z/gluestack-ui-provider/  tema
    z/<primitiva>/                 plantillas Gluestack v5 sin modificar
  global.css                       bloque del tema (entre marcadores)
  nativewind-env.d.ts
registry.json                      manifiesto generado: archivos, dependencias e items requeridos
example/                           app de Expo con los demos; corre las pruebas de los componentes
docs/                              guías de uso y catálogo de tipos públicos
```

Las reglas de contrato y uso de los componentes están en [docs/](docs/tipos-publicos.md).

## Mantenimiento

```bash
npm ci
npm run build:registry   # regenera registry.json a partir de registry/
npm run check            # falla si registry.json está desactualizado
npm test
```

- `build:registry` asigna cada archivo a un item y deduce las dependencias de sus imports. Falla si un
  componente importa algo fuera del registro (por ejemplo, un hook de la aplicación): así el
  registro se mantiene autocontenido.
- Las versiones de los paquetes npm se declaran en `package.json` → `elementaria.versions`.
- Para importar los componentes de un proyecto existente (reemplaza `registry/` y `docs/`):
  `npm run import -- ../mi-proyecto`. El `global.css` del proyecto debe tener los marcadores
  `/* elementaria:theme:start */` y `/* elementaria:theme:end */`.

- El script no se llama `build` a propósito: npm instala las dependencias de desarrollo de un
  paquete de GitHub que tiene un script `build`, y cada `npx github:…` tardaría más.

### Demos y pruebas de los componentes

`example/` es una app de Expo con la documentación interactiva: una página por componente, con
sus props editables, su API y ejemplos. Usa los componentes directo de `registry/`, así que un
cambio se ve al guardar. Tiene sus propias dependencias; no llega a los proyectos que instalan
componentes.

```bash
cd example
npm install          # también enlaza registry/node_modules, para que los componentes encuentren sus paquetes
npm run web          # abre http://localhost:8081/docs
npm test             # pruebas nativas y web; `-- --selectProjects web` limita la plataforma
npm run lint
npm run typecheck    # y `typecheck:web`; la primera vez tarda minutos, después reutiliza su caché
```

- Las pruebas van junto a su componente (`registry/components/ui/button/Button.test.tsx`; las de
  web, `.test.web.tsx`). El registro y el paquete las excluyen.
- Cada demo se describe en `example/pages/docs/<componente>/<nombre>Doc.tsx`, se registra en
  `example/pages/docs/registry.ts` y tiene sus ejemplos en `examples/`.
- La referencia de props (`api.json`) se genera sola al iniciar o probar; no se versiona.
- Si aparece «Cannot find module 'react'» desde `registry/`, falta el enlace: corre
  `node scripts/link-registry.mjs` en `example/`.

### Publicar una versión

Las versiones se publican con [release-it](https://github.com/release-it/release-it) desde `main`,
con el árbol de trabajo limpio:

```bash
npm run release              # interactivo: propone la versión según los commits
npm run release -- minor     # o indica el incremento
npm run release -- --dry-run # muestra lo que haría
```

El proceso ejecuta `check` y `test`, sube `version` en `package.json`, regenera `registry.json`,
actualiza `CHANGELOG.md` a partir de los commits (Conventional Commits), crea el commit
`chore: release vX.Y.Z` y el tag `vX.Y.Z`, hace push y crea el release en GitHub. No publica en npm.

Para crear el release en GitHub define `GITHUB_TOKEN` (permiso `contents: write`); sin token,
release-it abre el formulario del release en el navegador.

Después, en cada proyecto: cambia el tag del script `ui` y ejecuta `npm run ui -- update`.
