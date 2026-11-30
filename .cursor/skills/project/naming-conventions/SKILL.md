---
name: naming-conventions
description: Convenciones de nombrado para subterra-tool (Next.js, TypeScript, identificadores en inglés).
metadata:
  version: "1.1.0"
  domain: project
---

# Convenciones de Nombrado

## This repo (subterra-tool)

Código (archivos, variables, funciones, componentes, commits): **inglés**. Chat: español. JSDoc `@description` de componentes custom: **castellano**. Next.js App Router, no Astro.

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

## PascalCase

- Componentes React: archivo `SiteHeader.tsx` **dentro** de `src/components/site-header/`. Un componente custom = una carpeta. shadcn sigue en `src/components/ui/` (CLI).

## Tests

- Mismo nombre que el archivo cubierto, sufijo `.test.ts` / `.test.tsx`, **junto al código**.
- Ejemplo: `src/lib/utils.ts` → `src/lib/utils.test.ts`.
- Ejemplo componente: `src/components/app-shell/AppShell.tsx` → `src/components/app-shell/AppShell.test.tsx`.
- No uses `_mypage.test.ts` ni una carpeta `app/pages`.
