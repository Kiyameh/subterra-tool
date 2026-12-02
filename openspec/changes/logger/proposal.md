# Proposal

## Why

Los hitos de dominio (sesión creada, invitación inválida, petición absorbida) no se registran. Sin un pipe único, cada feature acabará con `console.log` suelto y el paso a un drain de Vercel se duplicará con el de errores.

## What Changes

- Nueva feature `logger`: `report.event(nombre, metadata)` para hitos esperados y `report.anomaly(nombre, metadata)` para situaciones no ideales que la app absorbe. No hay `report.error`; los fallos de sistema van por `error-handling`.
- Nombres y metadata tipados: un mapa por nivel y una interfaz por evento en `src/features/logger/interfaces/`.
- Un transporte único (hoy `console`); `error-handling` emite por el mismo sitio.
- ESLint (warn): un archivo `"use client"` no puede usar `report.event` / `report.anomaly` ni lanzar o reportar errores de sistema. Los componentes cliente que hoy loguean (`GoogleSignInButton`, `SessionControls`) se refactorizan a solo UI.
- Instrumentar las Server Actions vivas con `event` / `anomaly` según el catálogo v1.
- Fuera de alcance: proveedor Vercel, diccionario de terceros, log en cada guarda o cookie caducada, `src/modules/`.

## Capabilities

### New Capabilities

- `logger`: registro tipado de hitos (`event`) y anomalías absorbidas (`anomaly`) sobre un transporte compartido con los errores de sistema.

### Modified Capabilities

- (ninguna en `openspec/specs/`; el contrato de errores de sistema se ajusta en el change `error-handling`, aún no archivado)

## Impact

- `src/features/logger/` (transporte, `report`, mapas, interfaces, tests).
- Call sites en Server Actions de authentication y authorization.
- Regla ESLint custom + refactor de los dos componentes cliente que hoy usan `console.error`.
- Dependencia de implementación: aplicar `logger` (transporte) antes o junto a `error-handling`.
- Sin dependencias npm nuevas (salvo lo mínimo si la regla ESLint lo exige en el propio repo).
