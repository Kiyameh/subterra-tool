---
name: naming-conventions
description: Convenciones de nombrado para subterra-tool (Next.js, TypeScript, identificadores en inglés).
metadata:
  version: "1.2.0"
  domain: project
---

# Convenciones de Nombrado

## Trigger

Usar cuando se crean ficheros, variables, componentes, URLs o cualquier elemento que requiera un nombre.

## UPPERCASE SNAKE

- Constantes globales `const GLOBAL_CONFIG = ....`

## camelCase

- Constantes locales `const itemCount = ....` _(con scope limitado)_
- Funciones `createThing()`
- Variables `let selectedId = ....`
- Propiedades `firstName: "John"`

## kebab-case

- id en html `id="my-id"`
- urls `/my-profile`
- segmentos de App Router `src/app/cave-list/page.tsx`
- directorios `components`, `site-header` _(carpeta del componente en kebab-case)_
- archivos no-componente `.ts` `date-format.ts`
- archivos de configuración de un módulo: `*.config.ts` (el nombre es el dominio, no un detalle de implementación)

## PascalCase

- Componentes React: archivo `SiteHeader.tsx` **dentro** de una carpeta kebab. Chrome: `src/components/<kebab>/`. UI de un feature: `src/features/<feature>/components/<kebab>/`. Un componente custom = una carpeta. shadcn sigue en `src/components/ui/` (CLI). Sin barrels `index.ts` en features.
- Clases de un módulo: archivo PascalCase con el **mismo nombre que la clase**, junto a `types.ts`.

## Tests

- Mismo nombre que el archivo cubierto, sufijo `.test.ts` / `.test.tsx`, **junto al código**.
- Ejemplo: `src/lib/utils.ts` → `src/lib/utils.test.ts`.
- Ejemplo componente: `src/components/app-shell/AppShell.tsx` → `src/components/app-shell/AppShell.test.tsx`.
- Ejemplo feature: `src/features/<feature>/services/<file>.ts` → `src/features/<feature>/services/<file>.test.ts` (misma carpeta de capa: `actions`, `services`, `domain` o `components`).
- No uses `_mypage.test.ts` ni una carpeta `app/pages`.
