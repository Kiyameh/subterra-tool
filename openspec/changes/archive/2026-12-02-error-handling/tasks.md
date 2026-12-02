# Tasks

## 1. Feature error-handling

- [x] 1.1 Añadir `SubterraError` (mensaje, `code` opcional, `cause` nativo) y constantes de código en `error-handling.config.ts` (`firebase.admin-env`, `mongodb.env`); verificar tests de instancia, `name` y `code`.
- [x] 1.2 Implementar `wrapError`: identidad si ya es `SubterraError`, wrap de `Error` sin mutar el original (mismo mensaje, `cause`), wrap de no-Error; verificar los tres escenarios en test.
- [x] 1.3 Implementar `reportError` (wrap + `emit` de logger con `level: "error"` + return) y serializar `code` (no `cause`) en `emit`; verificar con spy de `emit` que no llama a `console.error` y que un `SubterraError` no se reenvuelve.
- [x] 1.4 Ampliar la regla ESLint `no-logger-in-client` a imports de `features/error-handling`; verificar fixture cliente que dispare el warn y uno servidor que no.

## 2. Sink de request no capturado

- [x] 2.1 Añadir `instrumentation.ts` según Next 16 y delegar `onRequestError` a `reportError` sin relanzar; verificar que el gancho llama a `reportError`.

## 3. Migración de features vivas (servidor)

- [x] 3.1 Sustituir `MongodbEnvError` por `SubterraError` con código `mongodb.env` (env, ping, tests); verificar `toThrow(SubterraError)` y que `pingDatabase` usa `reportError` y ramifica por `code`.
- [x] 3.2 Sustituir `FirebaseAdminEnvError` en servidor (env admin, sesión, `getSessionUser` solo reporta env admin, tipos, tests); `parseFirebaseWebEnv` / `getFirebaseWebEnv` usan `Error` plano; verificar tests de env y `toSignInErrorMessage`.
- [x] 3.3 Sustituir `console.error` en authorization servidor por `reportError`, sin reportar `{ ok: false }` ni el `11000`; verificar tests de esas actions.
- [x] 3.4 Eliminar `*EnvError.ts` de `src/features` y confirmar que ningún `"use client"` importa `reportError` ni `SubterraError` para lanzar; verificar búsqueda y `npm run typecheck`.

## 4. Integration check

- [x] 4.1 Ejecutar `npm run check` y corregir lint, format, types y tests rotos por el rename de errores.

## Workflow follow-up

- Aplicar después de `logger` (`emit` debe existir).
- Archivar el change cuando la implementación esté revisada.
