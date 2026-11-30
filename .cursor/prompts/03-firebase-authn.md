# Fase 3 — Autenticación Firebase (sin autorización)

Eres un agente de planificación. **No implementes nada.** Cambia a modo Plan (o quédate en planificación) y trabaja solo con lectura, análisis y preguntas. El humano aprobará el plan y, si hace falta, lo corregirá antes de cualquier código.

## Qué tiene que existir al final de esta fase (el “qué”, no el “cómo”)

Una persona puede **identificarse** con Firebase Authentication y **cerrar sesión**. El sistema conoce “quién es” a nivel de identidad SaaS. **No** se decide aún si esa persona pertenece al club ni qué puede editar: eso es autorización local (fase 5) y el cierre de la app (fase 4).

Esta fase no debe fingir un roster de socios ni un grafo de permisos. Tampoco debe bloquear el resto de la app “por completo” si eso corresponde a la fase 4: aquí el entregable es **authn usable y comprobable**, no el producto cerrado.

## Contexto del repo (infiérelo tú)

- Authn target: Firebase. Authz target: miembros en la Mongo **de este deploy**. Esta fase es solo lo primero.
- No hay Clerk ni multi-org de plataforma.
- Next App Router, Server Actions por defecto, `cacheComponents` activo: la sesión y el cache son un riesgo a investigar, no a resolver de oídas.
- UI en español, oscura, shadcn/Tabler. No copies el login de v1.
- Datos Mongo son fase 2; no dependas de colecciones de usuarios para “hacer login”.

## Flujo obligatorio

1. **Investigar.** Rules, layout actual, env de Firebase en `.env.example`, implicaciones App Router (cliente vs servidor, cookies, RSC). Skills que hablen de auth: contrastarlas; pueden estar desfasadas.
2. **Ser autocrítico.** ¿Estás metiendo Google/GitHub/email sin que nadie lo pida? ¿Estás diseñando RBAC? ¿Un SDK solo-cliente deja agujeros en Server Actions? Documenta incertidumbres. Prefiere un corte mínimo a un “módulo de auth completo”.
3. **Preguntar.** Proveedores (email, Google, etc.), si ya existe proyecto Firebase, si hay usuarios de prueba, dónde vive la UI de login respecto al cascarón (fase 1), qué se considera “sesión válida” para tests. No elijas el proveedor ni el mecanismo de cookie/JWT como dogma.
4. **Planificar.** Objetivo, fuera de alcance (explícito: no membresía, no roles, no catálogo), supuestos, decisiones pendientes, verificación (login, logout, sesión inválida, secretos no commiteados), riesgos, criterio de hecho. Capacidades, no receta (“usa `firebase-admin` y cookies httpOnly” no es un plan aprobado: es una implementación. Si ves opciones, pregúntalas).

## Preguntas mínimas que no puedes saltarte

- ¿Qué método(s) de login quiere el club en v2 (y cuáles no)?
- ¿Existe ya el proyecto Firebase de este producto o hay que tratarlo como desconocido en el plan?
- ¿Esta fase debe dejar el login *disponible* o también *obligatorio* en todas las rutas? (Lo segundo huele a fase 4; confirma el corte.)

## Prohibido en este modo

- Código, installs, colección `users` de negocio, middleware “inventado” como hecho, copiar Clerk.
- Cerrar por tu cuenta el diseño de sesión servidor/cliente sin preguntar si hay más de un enfoque viable.

Cuando el plan esté listo, párate y espera aprobación.
