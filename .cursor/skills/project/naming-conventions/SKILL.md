---
name: naming-conventions
description: Convenciones de nombrado para subterra-tool (Next.js, TypeScript, identificadores en inglés).
metadata:
  version: "1.1.0"
  domain: project
---

# Convenciones de Nombrado

## This repo (subterra-tool)

Código (archivos, variables, funciones, componentes, commits): **inglés**. Chat: español. Next.js App Router, no Astro.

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
- directorios `components` _(evitar nombres compuestos innecesarios)_
- archivos no-componente `.ts` `date-format.ts`

## PascalCase

- Componentes React `Button.tsx`

## Tests

- Mismo nombre que el archivo cubierto, sufijo `.test.ts` / `.test.tsx`, **junto al código**.
- Ejemplo: `src/lib/utils.ts` → `src/lib/utils.test.ts`.
- No uses `_mypage.test.ts` ni una carpeta `app/pages`.
