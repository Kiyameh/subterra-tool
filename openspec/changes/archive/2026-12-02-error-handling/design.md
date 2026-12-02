# Design

## Context

Hoy cada feature define su `*EnvError` y cada `catch` hace `console.error(...)`. Los fallos de dominio `{ ok: false }` no son errores de sistema: salen por `report.anomaly` (`logger`). El transporte lo posee `logger` (`emit`). See proposal.md — Why.

## Goals / Non-Goals

**Goals:**

- API `throw new SubterraError(message, { code?, cause? })`, `wrapError`, `reportError`.
- `reportError` → `emit` (no `console.error` propio).
- `onRequestError` → `reportError` (sin relanzar).
- Migrar auth, database-connection y authorization en servidor.
- Env web de Firebase en cliente: resultado / `Error` plano, no `SubterraError`.
- Cumplir ESLint: nada de `SubterraError` / `reportError` / `wrapError` en `"use client"`.
- Serializar `code` en `emit`; no serializar `cause`.

**Non-Goals:**

- Result types / `neverthrow`.
- Diccionarios de Firebase/Mongo.
- `report.error` en el logger.
- Observabilidad de Vercel (mismo `emit`).
- Migrar `src/modules/`.
- Código `firebase.web-env` (no hay call site de servidor).

## Decisions

### 1. Una clase, no jerarquía

`SubterraError extends Error` con `cause` nativo y `code?: string`.

Códigos (`error-handling.config.ts`): `firebase.admin-env`, `mongodb.env`.

### 2. Feature `src/features/error-handling/`

`SubterraError.ts`, `wrapError.ts`, `reportError.ts`, `types.ts`. `reportError` hace `wrapError` y `emit({ level: "error", error })` desde `@/features/logger`. Devuelve el `SubterraError`.

No marcar el módulo `"server-only"`: el ESLint impide usarlo en cliente. Los tests de Vitest pueden importarlo. `emit` sigue siendo `"server-only"` (stub en Vitest).

### 3. Wrap sin traducir

Identidad si ya es `SubterraError`. Si es `Error` nativo: mismo `message`, original en `cause`, sin mutar el original. Si no es `Error`: `String(value)` como mensaje, valor en `cause`. Sin mapa de terceros. Sin copiar prefijos de `console.error` al mensaje.

`toSignInErrorMessage` sigue en authentication (solo UI): códigos de Firebase Auth conocidos; si no hay código Auth y es `Error` con mensaje, ese mensaje (env web). `11000` → anomaly de logger, no `reportError`.

### 4. Distinguir env vs tercero por `code`

Tras `reportError` todo es `SubterraError`. El caller usa `reported.code === "mongodb.env"` / `"firebase.admin-env"` para el mensaje de env; si no hay código, mensaje genérico de UI.

### 5. `onRequestError` → `reportError`

`src/instrumentation.ts` (Next 16). El gancho solo llama a `reportError` y no relanza. En catches de action: `reportError` y resultado `{ ok: false }`, nunca throw después de reportar. Next/Vercel pueden pintar el fallo por su cuenta; el sink de la app es uno.

### 6. Servidor solamente

Client (`GoogleSignInButton`, `SessionControls`): mostrar `result.message` o `toSignInErrorMessage`; no `reportError` ni import de `SubterraError`. `parseFirebaseWebEnv` (`{ ok: false, error: Error }`); `getFirebaseWebEnv` lanza `Error` plano. Env admin/mongo: throw `SubterraError` en servidor.

ESLint: la misma regla `no-logger-in-client` avisa también imports de `features/error-handling`.

### 7. `getSessionUser`

Solo env admin (`firebase.admin-env`) llama a `reportError` y devuelve `null`. Cookie caducada / verify fallido: `null` sin reporte.

### 8. Serialización en `emit`

`serializeUnknownError` incluye `code` si el valor es string en el error. No incluye `cause` (anidación, no-Error, ciclos). Ajuste en `logger`, no un change nuevo.

### 9. Re-throw en conexión Mongo

`connectToMongodb` relanza mongoose. El `catch` servidor (`pingDatabase`) llama a `reportError`.

## Risks / Trade-offs

- [Aplicar este change antes que `logger`] → `emit` no existe. Orden: `logger` primero.
- [`instanceof` al cruzar Server Actions] → seguir devolviendo `{ ok: false }`.
- [Doble emit si report y re-lanzar] → la convención del punto 5.
- [ESLint por directiva, no por runtime] → módulos compartidos sin `"use client"` no se cubren; por eso el env web no usa `SubterraError`.

## Migration Plan

1. Tener `logger` / `emit` disponible.
2. Feature error-handling + serializar `code` en `emit` + tests (spy de `emit`, no de `console.error`).
3. Ampliar ESLint.
4. `instrumentation.ts`.
5. Migrar throws y catches de servidor; env web a `Error` plano; no añadir `reportError` a client components.
6. Borrar `*EnvError.ts`.
7. `npm run check`.

## Open Questions

Ninguna que bloquee. El transporte futuro sigue en `emit`.
