# Proposal

## Why

Los fallos de sistema (env de Firebase Admin/Mongo, excepciones de terceros, `catch` locales) se lanzan con clases distintas y se registran con `console.error` repetido. Eso impide un contrato único para el desarrollador y un único punto de salida cuando más adelante haya observabilidad.

## What Changes

- Nueva feature `error-handling`: una sola clase `SubterraError` (`throw new SubterraError(...)`), `wrapError` para terceros sin traducir, y `reportError` como única puerta de fallos de sistema.
- **BREAKING** (interno): se eliminan `FirebaseEnvError`, `FirebaseAdminEnvError` y `MongodbEnvError`. Admin/Mongo pasan a `SubterraError` con `code`. El env web de Firebase en cliente queda como `Error` plano / resultado `{ ok: false }`, no como error de sistema.
- Los `catch` de sistema que hoy llaman a `console.error` pasan por `reportError`. Tras reportar, el mensaje de env frente al genérico de UI se decide por `code`, no por `instanceof` de subclases.
- `reportError` no escribe en `console` por su cuenta: emite por el **transporte de `logger`**. No existe `report.error` en el logger. `emit` serializa `code` si el error lo trae; no serializa `cause`.
- Los errores no capturados del request de Next se enganchan a `reportError` vía `onRequestError` en `instrumentation.ts` (reportar, no relanzar).
- Lanzar `SubterraError` y llamar a `reportError` solo en servidor. ESLint (warn) lo exige en archivos `"use client"` (la misma regla que `logger`, ampliada a `error-handling`). Los dos componentes cliente que hoy loguean se refactorizan a mensajes de UI.
- Fuera de alcance: resultados de dominio `{ ok: false }` (van a `report.anomaly` en `logger`); diccionarios de errores externos; Sentry/OTel; unificar copy de UI o `error.tsx`.

## Capabilities

### New Capabilities

- `error-handling`: contrato de errores de sistema de la app (clase única, wrap de terceros, reporte por el transporte compartido).

### Modified Capabilities

- (ninguna; el inventario de specs archivado no incluye esta capacidad)

## Impact

- Nueva carpeta `src/features/error-handling/` (clase, wrap, `reportError`; tests colocados).
- Ajuste pequeño en `emit` (`logger`): incluir `code` en la serialización del error.
- Migración en `src/features/authentication`, `database-connection` y `authorization` (throws, `instanceof`, `console.error`, tipos `*EnvError`).
- `instrumentation.ts` delega en `reportError` sin relanzar.
- Depende del transporte definido en el change `logger`.
- `toSignInErrorMessage` y el `11000` absorbido siguen en su feature; el `11000` es anomaly de logger, no `reportError`.
- Árbol `src/modules/` no se migra.
- Sin dependencias npm nuevas.
