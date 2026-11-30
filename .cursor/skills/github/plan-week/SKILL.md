---
name: plan-week
description: >-
  Propone el lote semanal del Centro de control (≤5–7 tareas), espera aprobación
  del usuario y solo entonces escribe Iteration. Usar cuando el usuario pida
  planificar la semana, propón la semana, o asignar la iteración.
metadata:
  version: "1.0.0"
  domain: github
---

# plan-week

Leer primero `github-board` (contrato + [reference.md](../github-board/reference.md)).

## Objetivo

Proponer qué **tareas** entran en la iteración objetivo. El campo `Iteration` es el acto de aprobación: **nunca** escribirlo sin OK explícito del usuario.

## Pasos

1. Resolver la iteración objetivo (por defecto: semana actual / `@current`; si el usuario nombra `Week N`, usar esa).
2. Listar items abiertos del Project (GraphQL `projectV2.items`) con Status, Project, Iteration, Executor, Domain, título, número, repo.
3. Filtrar candidatos:
   - Solo issues con label/tipo **tarea** (no funcionalidades).
   - Preferir: overflow de la iteración anterior → Ready sin iteración → Backlog de alto valor.
   - Respetar Domain y capacidad (código + personal juntos).
4. Proponer un lote de **máximo 5–7** tareas, con una línea de justificación cada una.
5. Mostrar la propuesta y **parar**. Esperar aprobación, recorte o rechazo.
6. Tras OK:
   - Setear `Iteration` solo en las tareas aprobadas (IDs en reference.md).
   - Si siguen en Backlog, pasarlas a `Ready`.
   - No tocar funcionalidades padre.
7. Confirmar con lista final + enlace a la vista This week.

## Formato de propuesta

```markdown
## Propuesta Week N (hasta 7)

1. owner/repo#xx — título — por qué
2. …

¿Apruebas este lote, recortamos, o cambiamos la semana?
```

## No hacer

- No auto-asignar Iteration.
- No meter funcionalidades en la iteración.
- No superar el WIP blando sin avisar (si el usuario insiste en más de 7, avisar y proceder solo si confirma).
- No cerrar issues ajenas a la propuesta.
