# Tasks

## 1. Feature logger

- [x] 1.1 Añadir `emit` (record `event` | `anomaly` | `error` → `console.log` JSON) y tests de un write por llamada; verificar el spy de `console.log`.
- [x] 1.2 Añadir interfaces v1 en `src/features/logger/interfaces/` (un archivo por interfaz) y los mapas `LogEventMap` / `LogAnomalyMap`; verificar que el typecheck falla en un test de tipos o fixture si el metadata no coincide.
- [x] 1.3 Implementar `report.event` y `report.anomaly` sobre `emit`; verificar tests de nombre/metadata y que no existe `report.error`.

## 2. ESLint y cliente

- [x] 2.1 Añadir regla ESLint warn: `"use client"` no usa `report.event`/`report.anomaly` ni `SubterraError`/`reportError`/`wrapError`; verificar un fixture cliente que dispare el warn y uno servidor que no.
- [x] 2.2 Refactorizar `GoogleSignInButton` y `SessionControls` para que el catch solo muestre UI (mensaje de action o `toSignInErrorMessage`), sin `console.error` ni reporte; verificar tests de esos componentes.

## 3. Catálogo v1 en Server Actions

- [x] 3.1 Instrumentar `createSession` / `destroySession` (`auth.session.created`, `create_failed`, `destroyed`, `destroy_failed`); verificar tests de action con spy de `report`.
- [x] 3.2 Instrumentar access requests, invites y remove reader con los nombres del spec; no loguear `getSessionUser` null ni guardas de página; verificar tests de esas actions.

## 4. Integration check

- [x] 4.1 Ejecutar `npm run check` y corregir lint, format, types y tests.

## Workflow follow-up

- Aplicar `logger` antes de `error-handling` (este change exporta `emit`).
- Archivar cuando la implementación esté revisada.
