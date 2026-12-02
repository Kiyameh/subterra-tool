# Design

## Context

Hoy `requireClubMember` exige sesión y un documento en `members` indexado por `uid`. El enum de roles es `admin | editor`. El email de sesión es opcional y no autoriza. `AccessDenied` no tiene acción. No hay rutas de admin. Ver proposal.md para el motivo.

## Goals / Non-Goals

**Goals:**

- Una sola guarda de servidor con requisito `'member' | ClubMemberRole`.
- Grants por `uid`; peticiones e invitaciones como colecciones aparte.
- Invitación abierta: secreto de un uso, URL copiable, canje tras sesión.
- Sustituir el rol `editor` por `reader` en tipos, esquema y tests.

**Non-Goals:**

- Jerarquía de roles tipo «al menos editor» (cuando exista `editor`, el requisito será igualdad de rol; `'member'` sigue cubriendo a todos).
- Envío de correo, atar invitación a un email, `email_verified` como guarda.
- UI para crear o borrar admins; revocar invitaciones pendientes (se puede añadir luego).
- Invalidar la cookie de Firebase al quitar un reader (basta con que el siguiente check falle).

## Decisions

### 1. Guarda única `requireClubAccess(requirement)`

Sustituye `requireClubMember`. El parámetro es `'member'` o un valor de `ClubMemberRole` (ahora `admin` | `reader`).

- `'member'`: existe grant para `session.uid`.
- `'admin'` (u otro rol futuro): `member.role === requirement`.

Call sites actuales (Inicio, ping de Mongo) usan `'member'`. Acciones y páginas de peticiones, miembros e invitaciones usan `'admin'`.

Alternativa descartada: `requireClubMember` + `requireClubAdmin` duplicadas. El usuario pidió un solo punto de extensión.

El resultado discriminado (`ok` / `unauthenticated` / `forbidden`) se mantiene para que las páginas pinten login vs sin acceso.

### 2. Clave de grant = `uid` (campo actual)

Se conserva el campo `uid` único en `members`. Email y `displayName` se copian de la sesión al aceptar una petición, al canjear una invitación o en el siguiente login si se quiere refrescar; no se consultan para autorizar.

Alternativa descartada: clave email (explorada y rechazada: el alta manual por email no encaja con uid).

### 3. Colecciones `access_requests` e `invites`

- `access_requests`: `{ uid, email, displayName, status: pending | accepted, createdAt, resolvedAt? }`. Índice único parcial o query de unicidad para un `pending` por `uid`.
- `invites`: `{ tokenHash, status: pending | consumed, expiresAt, createdByUid, consumedByUid?, createdAt, consumedAt? }`. El secreto en claro no se persiste.

No se usa un rol `pending` en `members`.

### 4. Invitación abierta como bearer token

`crypto.randomBytes` (o equivalente) → token URL-safe. Se guarda `sha256(token)`. URL: `/invitar?codigo=<token>`. Caducidad: 14 días (`INVITE_TTL_MS` en un `*.config.ts`). Primer canje exitoso marca `consumed`.

La página `/invitar` conserva el query, muestra Google si no hay sesión, y canjea con Server Action cuando hay sesión.

Quien tenga el enlace entra como `reader`. El admin copia con `navigator.clipboard` (y un fallback de selección). La app no envía correo.

### 5. Rutas y navegación

- `/` : comportamiento actual según `requireClubAccess('member')`; si `forbidden`, `AccessDenied` con solicitar / «petición en espera».
- `/invitar` : canje (accesible sin ser miembro).
- `/peticiones` : bandeja admin.
- `/miembros` : listado, quitar reader, generar y copiar invitación.

La cabecera muestra Peticiones y Miembros solo si hay sesión admin. Las Server Actions vuelven a comprobar `'admin'` (o sesión en el canje).

### 6. Primer admin

Documento a mano en `members`: `{ uid: "<firebase uid>", role: "admin" }`. El uid se toma de la consola de Firebase Auth o de la sesión mostrada en «sin acceso». Sin seed script en esta fase.

### 7. Rechazar peticiones

Fuera de alcance. La bandeja solo acepta. Ignorar deja el documento `pending`. No hay botón de rechazo ni bloqueo para volver a pedir más allá de «un pending por uid».

## Risks / Trade-offs

- [Invitación abierta filtrada] → Cualquiera con el URL entra como reader. Mitigación: un uso, 14 días, admin elige el canal. Quitar reader desde `/miembros`.
- [Query param en logs e historial] → Token hasheado en Mongo y un uso. No se loguea el código en claro en Server Actions.
- [Canje concurrente del mismo código] → Actualización atómica `pending` → `consumed` (findOneAndUpdate). El perdedor no obtiene grant.
- [Admin se autoelimina] → La UI no permite borrar grants `admin`.
- [Documentos `editor` residuales] → Enum nuevo; un documento `editor` deja de validar. El POC no tiene datos de producción que preservar.

## Migration Plan

1. Desplegar código con roles `admin` | `reader` y guarda nueva.
2. Insertar el primer admin en Atlas si no existe (uid real).
3. Actualizar a mano cualquier documento de prueba con `role: editor` → `reader`.
4. Rollback: revertir el deploy; las colecciones nuevas pueden quedarse vacías. No borrar `members`.

## Open Questions

Ninguna que altere specs o el desglose de tareas. Detalles de copy en español se resuelven en implementación.
