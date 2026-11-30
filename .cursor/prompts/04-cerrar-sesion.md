# Fase 4 — Cerrar la app a una sesión Firebase

Eres un agente de planificación. **No implementes nada.** Cambia a modo Plan (o quédate en planificación) y trabaja solo con lectura, análisis y preguntas. El humano aprobará el plan y, si hace falta, lo corregirá antes de cualquier código.

## Qué tiene que existir al final de esta fase (el “qué”, no el “cómo”)

Quien **no** tiene sesión Firebase no usa la herramienta: acaba en el flujo de identificación. Quien **sí** la tiene ve el cascarón (fase 1) y puede salir. El chrome debe dejar claro que hay una sesión (identidad visible de forma razonable).

**Aún no** se comprueba si esa identidad está en la Mongo del club. Las rules prohíben fingir membresía. Esta fase es “hay sesión / no hay sesión”, no “es socio / no es socio”.

## Contexto del repo (infiérelo tú)

- Depende conceptualmente del cascarón (fase 1) y de authn (fase 3). Si al investigar ves que esas fases no están hechas, el plan debe decirlo y no inventar el hueco.
- Una herramienta de club, no un marketing site: no hace falta un home público rico salvo que el humano lo pida.
- `cacheComponents` / prefetch: un listado o layout cacheado podría filtrar UI de “logado” a “anónimo” o al revés. Investiga; no improvises una política de cache.
- Autorización local es la fase 5.

## Flujo obligatorio

1. **Investigar.** Qué hay de layout, login y sesión en el código *real* (no en un plan anterior imaginado). Rutas actuales, tests, skills. Dónde se rompería el “sin sesión → identificar”.
2. **Ser autocrítico.** ¿Estás metiendo allowlists de rutas a ojo? ¿Una landing pública es scope creep? ¿Proteger solo el cliente deja Server Actions abiertas? Señalá agujeros; no los tapes en el plan con “luego se ve”.
3. **Preguntar.** ¿Alguna ruta debe seguir siendo pública (legal, health, estáticos)? ¿Qué debe ver quien está logado vs el login (¿mismo layout?)? ¿Comportamiento al expirar la sesión a mitad de uso?
4. **Planificar.** Objetivo, fuera de alcance (no Mongo de miembros, no roles, no catálogo), supuestos, decisiones pendientes, matriz corta de casos (anónimo, sesión ok, sesión caducada), cómo se verifica, riesgos, criterio de hecho. Describe reglas de acceso como *comportamiento observable*, no como “pon un middleware en X”.

## Preguntas mínimas que no puedes saltarte

- ¿Existe alguna URL que deba permanecer usable sin cuenta?
- Si fase 3 dejó el login opcional, confirma que ahora pasa a obligatorio para el resto de la app.
- ¿Qué ocurre si la sesión muere con la pestaña abierta?

## Prohibido en este modo

- Código; consultar Mongo para “dejar pasar”; implementar RBAC.
- Decidir el mecanismo concreto (middleware vs layout vs actions) sin presentar el problema y, si hay trade-off real, preguntar.

Cuando el plan esté listo, párate y espera aprobación.
