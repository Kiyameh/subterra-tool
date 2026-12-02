# Proposal

## Why

El POC ya autentica con Firebase y comprueba membresía, pero el grant vive atado a un uid sembrado a mano, el rol `editor` no es el que el club necesita, y no hay forma de pedir acceso ni de invitar. Sin un ciclo de alta operable, no se puede abrir la herramienta a más socios.

## What Changes

- **BREAKING**: la membresía deja de usar el rol `editor`. Los roles de club pasan a ser `admin` y `reader`.
- **BREAKING**: `requireClubMember` y un hipotético `requireClubAdmin` se unifican en una sola guarda parametrizada (`member` o un rol), reutilizable cuando existan más roles.
- Un usuario autenticado cuyo uid no está en `members` ve «sin acceso» y puede **solicitar** entrada.
- Un admin ve una **bandeja de peticiones pendientes** y puede aceptarlas (el uid pasa a `members` como `reader`).
- Un admin puede **generar una invitación abierta**, copiar el enlace y enviarlo por su propio correo. Quien abre el enlace, inicia sesión y canjea el código se convierte en `reader`.
- Un admin puede listar miembros y **quitar readers** (no admins). El primer admin se sigue sembrando a mano en Mongo.
- Fuera de alcance: envío de correo por la app, invitaciones atadas a un email, crear o eliminar admins desde la UI, notificaciones, y el catálogo de cavidades.

## Capabilities

### New Capabilities

- `club-membership`: grants del club (uid de Firebase + rol), listado de miembros, baja de readers y la guarda de acceso parametrizada.
- `access-requests`: solicitud de acceso de un autenticado no miembro y bandeja de aceptación del admin.
- `open-invites`: generación, copia y canje de invitaciones abiertas de un solo uso.

### Modified Capabilities

- (ninguna; el inventario de specs del proyecto está vacío)

## Impact

- Módulo `src/modules/authorization`: esquema `members`, tipos de rol, lookup y guarda.
- Nuevas colecciones Mongo para peticiones e invitaciones en este mismo módulo (o subcarpetas del mismo alcance).
- Server Actions de solicitar, aceptar, generar/canjear invitación y quitar reader; cada una llama a la guarda parametrizada.
- Rutas/UI: pantalla sin acceso con acción de solicitar; bandeja de peticiones; listado de miembros + generar/copiar invitación; página de canje `/invitar`.
- Cabecera: enlaces de admin visibles solo con rol `admin`.
- Tests Vitest de la guarda, del canje y de las actions. Sin proveedor de correo ni dependencias nuevas de mensajería.
