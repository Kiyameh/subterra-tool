# Tasks

## 1. Membership grants and access guard

- [x] 1.1 Cambiar `CLUB_MEMBER_ROLES` a `admin` | `reader`, actualizar el schema de `members` y los tests/fixtures que usan `editor`; verificar con `npm test` en el módulo de autorización y `npm run typecheck`.
- [x] 1.2 Sustituir `requireClubMember` por `requireClubAccess(requirement)` (`member` o rol), adaptar call sites (Inicio, ping Mongo) a `'member'` y cubrir con tests: sin sesión, uid ausente, reader vs admin; verificar que `require-club-access.test.ts` (o el archivo renombrado) pasa.
- [x] 1.3 Añadir lectura de todos los grants y baja de un `reader` (rechazar baja de `admin`) como funciones de persistencia con tests de no duplicar uid y de rechazo de admin; verificar con `npm test` en esas funciones.

## 2. Access requests

- [x] 2.1 Añadir modelo `access_requests` y Server Actions de solicitar (sesión, no miembro, un pending por uid) y de listar/aceptar (solo admin → grant `reader`); verificar tests de duplicado, miembro existente y aceptación.
- [x] 2.2 Extender `AccessDenied` con solicitar o «petición en espera» según haya pending; verificar tests de componente y el flujo en `HomeContent`.
- [x] 2.3 Crear la ruta `/peticiones` (bandeja admin, denegada a reader) y el enlace en cabecera solo para admin; verificar tests de página o de guarda `'admin'` y `npm run typecheck`.

## 3. Open invites

- [x] 3.1 Implementar generación de invitación (token aleatorio, hash, TTL 14 días) y canje atómico (`pending` → `consumed`, grant `reader` o no-op si ya es miembro); verificar tests de segundo canje, caducidad, admin que no pierde rol y carrera findOneAndUpdate.
- [x] 3.2 Crear `/invitar?codigo=` (login si no hay sesión, canje si hay) y en `/miembros` el listado, quitar reader, generar invitación y copiar enlace (sin envío de correo); verificar tests de UI de copiar/generar y `npm run typecheck`.
- [x] 3.3 Mostrar Peticiones y Miembros en la cabecera solo con rol admin; verificar test de cabecera o del chrome de navegación.

## 4. Integration check

- [x] 4.1 Ejecutar `npm run check` y corregir lint, format, types y tests rotos por el rename de la guarda y del rol.

## Workflow follow-up

- Aplicar el change cuando el usuario lo pida.
- Sembrar el primer admin en Mongo (uid de Firebase) fuera de la app.
- Archivar el change cuando la implementación esté revisada.
