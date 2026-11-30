---
name: create-functionality
description: >-
  Crea una funcionalidad (issue padre) en el Centro de control: repo correcto,
  label type:functionality + categoría (código|contenido|otros), campos
  Project/Domain/Executor, sin Iteration.
  Usar cuando el usuario pida una nueva funcionalidad, épica o agrupador de tareas.
metadata:
  version: "1.0.0"
  domain: github
---

# create-functionality

Leer primero `github-board` (contrato + [reference.md](../github-board/reference.md)).

## Entrada mínima

- Título / resultado esperado
- Valor del campo `Project` (metalicas-irati, agents-utils, casa, admin, …)
- Domain: `personal` o `code` (si no se dice: personal → agenda-personal; code → repo del Project)
- Categoría (label): `código` | `contenido` | `otros` — si falta, preguntar; default razonable `otros`

## Pasos

1. Elegir repo:
   - `Domain=personal` → `Kiyameh/agenda-personal`
   - `Domain=code` → repo del proyecto de código
2. Crear issue:
   - Título: `[Funcionalidad] …`
   - Labels: `type:functionality` + **una** categoría (`código` | `contenido` | `otros`)
   - Body con **Resultado esperado** y **Notas** (opcional)
3. Añadir al Project Centro de control (`addProjectV2ItemById`).
4. Setear campos (IDs en reference.md):
   - `Status` = Backlog
   - `Project` = valor elegido
   - `Domain` = code | personal
   - `Executor` = me
5. **No** asignar `Iteration`.
6. Devolver URL de la issue y confirmar campos.

## No hacer

- No crear subtareas aquí (usar `create-task`).
- No marcar agent-ready en una funcionalidad.
- No omitir la label de categoría ni poner más de una.
- No inventar un valor de `Project` que no exista en el campo; si hace falta uno nuevo, pedirlo al usuario (board-admin pendiente).
