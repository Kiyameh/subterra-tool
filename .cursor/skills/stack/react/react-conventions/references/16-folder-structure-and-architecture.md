# Folder structure and architecture

## Este repo

App Router bajo `src/app`. Utilidades en `src/lib`. Componentes shadcn en `src/components/ui`. El dominio y las capas de datos **se irán creando por fase**; no inventes `features/auth` o un árbol de colecciones Mongo.

- Un componente custom por archivo **y** por carpeta: `src/components/<kebab-name>/<PascalName>.tsx`.
- Tests colocalizados en esa carpeta: `PascalName.test.tsx`.
- JSDoc breve en castellano con `@description` en el export del componente (propósito o lugar de uso).
- shadcn en `src/components/ui/` (layout del CLI; no una carpeta por primitiva).
- No CSS Modules junto al componente.

## Cuando usar

- Al definir organizacion base para componentes, hooks y servicios.

## Reglas de estilo

- Co-localizar tests y tipos del componente.
- Organizar por feature cuando el dominio crezca (cuando exista).
- Evitar carpetas `utils` genericas sin criterio.

## Ejemplo correcto

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    app-shell/
      AppShell.tsx
      AppShell.test.tsx
    site-header/
      SiteHeader.tsx
    ui/
  lib/
    utils.ts
```

Cuando una feature tenga entidad, colocaliza action + UI de esa feature. No copies el arbol de v1.

## Anti-patrones

- Inventar `features/auth` o modelos de cuevas antes de esa fase.
- Archivos gigantes con multiples responsabilidades.
- `LoginForm.module.css` u otros CSS Modules.

## Checklist rapida

- Co-localizacion de tests.
- Sin CSS Modules.
- Sin carpetas de dominio vacias “por si acaso”.
