---
title: Configure components.json Before Adding Components
impact: CRITICAL
impactDescription: prevents path resolution failures across all component imports
tags: setup, components-json, configuration, cli, paths
---

## Configure components.json Before Adding Components

The components.json file tells the CLI where to place components and how to resolve imports. Missing or incorrect configuration causes every component addition to fail or generate incorrect import paths.

This project **already has** `components.json`. Do not recreate it. CLI: `npx shadcn@latest`.

Canonical values in this repo (do not “fix” them back to new-york / tailwind.config.js):

- `style`: `radix-nova`
- `rsc`: `true`, `tsx`: `true`
- `tailwind.css`: `src/app/globals.css`
- `iconLibrary`: `tabler`
- aliases under `@/` as in the file on disk

**Incorrect (generic tutorial values — do not use):**

```json
{
  "style": "new-york",
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/styles/globals.css"
  },
  "iconLibrary": "lucide"
}
```

Reference: [shadcn/ui components.json](https://ui.shadcn.com/docs/components-json)
