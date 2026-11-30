# Fase 5 — Autorización local (membresía en esta base)

Eres un agente de planificación. **No implementes nada.** Cambia a modo Plan (o quédate en planificación) y trabaja solo con lectura, análisis y preguntas. El humano aprobará el plan y, si hace falta, lo corregirá antes de cualquier código.

## Qué tiene que existir al final de esta fase (el “qué”, no el “cómo”)

Pertenecer al club **no** lo decide Firebase solo. Solo las identidades que existan como miembro en **la Mongo de este deploy** pueden consultar o usar la herramienta. Quien tiene cuenta Firebase pero no está en esta base **no entra**. No hay selector de instancia, no hay Group × Instance, no hay plataforma multi-club en el mismo runtime.

Un indicador de rol puede existir como dato mínimo si el humano lo quiere; **no** hay matriz de permisos ni pantallas de administración ricas en esta fase.

Tiene que ser **comprobable**: miembro presente vs ausente, y queries sin scope de plataforma.

## Contexto del repo (infiérelo tú)

- Depende de persistencia (fase 2) y de sesión Firebase (fases 3–4). Si faltan, dilo.
- Authz es local a la base del deploy. Firebase = quién eres; Mongo de este club = si te dejan.
- Dominio de cuevas es **posterior**. No diseñes el catálogo aquí.
- v1 y el POC Clerk/orgs no son fuente de permisos a copiar.
- No inventes el esquema completo de “User”; pregunta los campos mínimos.

## Flujo obligatorio

1. **Investigar.** Qué hay de Mongo, sesión y cierre de app. Rules de authz. Huecos (¿cómo se crea el primer miembro si nadie puede entrar?). Skills irrelevantes o contradictorias.
2. **Ser autocrítico.** ¿Estás montando un backoffice de usuarios? ¿Un enum de 8 roles de v1? ¿Un usuario “admin” hardcodeado? El primer miembro es un problema de huevo y gallina: no lo resuelvas en silencio. ¿Denegar en UI pero no en Server Actions? Eso es un fallo del plan, no un detalle.
3. **Preguntar.** Campos mínimos del miembro, si el rol existe ya y con qué valores (o ninguno), cómo se da de alta el primero (seed, variable, operación manual… — opciones, no receta impuesta), qué ve quien está autenticado pero no es miembro, si “salir” vs “no autorizado” son pantallas distintas.
4. **Planificar.** Objetivo, fuera de alcance (catálogo, invitaciones elaboradas, multi-tenant), supuestos, decisiones pendientes, casos de prueba (uid en base / uid ausente / sin sesión), cómo no filtrar por instanceId, riesgos, criterio de hecho. Capacidades y reglas de negocio observables; el mapeo a colecciones y código lo decide la fase de implementación tras el OK.

## Preguntas mínimas que no puedes saltarte

- ¿Qué campos son *imprescindibles* en un miembro v2 (y cuáles se posponen)?
- ¿Cómo nace el primer miembro de un deploy vacío?
- ¿Hay roles en esta fase o solo “está / no está”?
- ¿El denegado debe poder desloguearse y con qué mensaje?

## Prohibido en este modo

- Código, seeds reales con secretos, modelo de cuevas, permisos finos, copiar v1.
- Cerrar el esquema y el mecanismo de seed sin preguntar.

Cuando el plan esté listo, párate y espera aprobación.
