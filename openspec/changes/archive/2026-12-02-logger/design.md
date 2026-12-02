# Design

## Context

No hay logging de dominio. `error-handling` (change hermano, no archivado) define `SubterraError` y `reportError`. Este change posee el transporte; aquel emite fallos de sistema por el mismo pipe. See proposal.md — Why.

## Goals / Non-Goals

**Goals:**

- API `report.event` / `report.anomaly` tipada.
- Transporte único intercambiable (console hoy).
- ESLint warn en `"use client"` para logger y para errores de sistema.
- Catálogo v1 en Server Actions.

**Non-Goals:**

- `report.error`.
- Proveedor Vercel.
- Log de cada `requireClubAccess` en páginas o de cookies caducadas al leer.
- `src/modules/`.

## Decisions

### 1. API y niveles

```
report.event("auth.session.created", { uid })
report.anomaly("auth.session.create_failed", { reason: "expired_token" })
```

El nivel es el método. Dos mapas: `LogEventMap` y `LogAnomalyMap`.

### 2. Carpetas

```
src/features/logger/
  report.ts
  emit.ts              // write del transporte; lo usa reportError
  logging.config.ts    // niveles, nombres si hacen falta constantes
  interfaces/          // una interfaz por archivo, PascalCase
  events.ts            // LogEventMap / LogAnomalyMap
```

`emit` no es la API pública de producto; `report` sí.

### 3. Interfaces v1 (payloades iniciales; se afinan luego)

Eventos: `AuthSessionCreated`, `AuthSessionDestroyed`, `AccessRequestSubmitted`, `AccessRequestAccepted`, `InviteGenerated`, `InviteRedeemed`, `MemberReaderRemoved`.

Anomalías: `AuthSessionCreateFailed`, `AuthSessionDestroyFailed`, `AccessRequestUnauthenticated`, `AccessRequestAlreadyMember`, `AccessRequestDuplicateAbsorbed`, `AccessRequestForbidden`, `InviteInvalid`, `InviteUnauthenticated`, `InviteForbidden`, `MemberRemoveForbidden`.

`AuthSessionCreateFailed.reason`: `empty_token` | `expired_token`. Fallos de env o excepciones en el `catch` no son anomaly (van a `error-handling`). `auth.session.destroy_failed` queda en el mapa; el `catch` de cookie no lo dispara. Denegación de `requireClubAccess` en **actions** sí se registra; en páginas, no. Pendiente previa e `11000` son `access.request.duplicate_absorbed`. `not_found` y `grant_failed` quedan fuera de v1.

Nombres string alineados al spec (`auth.session.created`, etc.). Campos típicos: `uid`, `email`, `displayName`, `reason`, `role` cuando aplique. Nunca token, cookie ni clave.

### 4. Transporte

Record: `{ level: "event" | "anomaly" | "error", name?: string, data?: object, error?: unknown, at: string }`.

Hoy: `console.log` de JSON (un formato, también para `error`, para no tener dos sinks). `reportError` llama a `emit` con `level: "error"`.

### 5. ESLint

Regla custom (warn) en este change: si el archivo contiene `"use client"`, prohibir import del logger (`report` / `emit`). `error-handling` ampliará la misma regla a `SubterraError` / `reportError` / `wrapError`.

`GoogleSignInButton` y `SessionControls`: el catch solo actualiza mensaje de UI (`toSignInErrorMessage` / resultado de la action). Sin `console.error` ni reporte.

### 6. Orden

Implementar `logger` (transporte + regla + call sites de dominio) y dejar `emit` exportado para `error-handling`. Si `error-handling` se aplica después, `reportError` sustituye el `console.error` temporal no debe existir: o se aplican en este orden, o `error-handling` no se aplica antes.

## Risks / Trade-offs

- [JSON en console vs `console.error` nativo] → Un formato estable para Vercel; stack de Error va en el record.
- [Mapas que crecen con cada evento] → Coste aceptado a cambio de tipado.
- [Regla por directiva, no por carpeta] → Cubre actions vs componentes en el mismo feature.

## Migration Plan

1. Feature logger + tests de tipado/runtime de `report` y `emit`.
2. ESLint + refactor de los dos client components.
3. Instrumentar Server Actions del catálogo v1.
4. `error-handling` engancha `reportError` a `emit`.
5. `npm run check`.

## Open Questions

Ninguna bloqueante. El catálogo de metadata se revisa a mano tras el primer merge.
