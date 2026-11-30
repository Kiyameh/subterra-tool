---
name: create-task
description: >-
  Crea una tarea (issue o sub-issue) en el Centro de control, con categoría
  (código|contenido|otros), campos Project/Domain/Executor y contrato agent-ready
  si aplica. Usar cuando el usuario pida una nueva tarea, card o subtarea.
metadata:
  version: "1.0.0"
  domain: github
---

# create-task

Leer primero `github-board` (contrato + [reference.md](../github-board/reference.md)).

## Entrada mínima

- Objetivo (una frase)
- Criterios de aceptación
- Campo `Project`
- Domain (`code` | `personal`)
- Categoría (label): `código` | `contenido` | `otros` — si falta, preguntar; default razonable `otros`
- Funcionalidad padre (número/URL), si existe
- Executor: `me` (default) o `agent`

## Pasos

1. Elegir repo (igual que create-functionality: personal → `agenda-personal`; code → repo del código).
2. Crear issue:
   - Título: `[Tarea] …` o `[Agent] …` si Executor=agent
   - Labels: `type:task` + **una** categoría (`código` | `contenido` | `otros`) (+ `agent-ready` solo si Executor=agent y el contrato está completo)
   - Body según plantilla abajo
3. Si hay padre: `addSubIssue` (padre = funcionalidad).
4. Añadir al Project Centro de control.
5. Setear: `Project`, `Domain`, `Executor`, `Status=Backlog` (o Ready si el usuario lo pide).
6. **No** setear `Iteration` aquí — eso es `plan-week` tras OK del usuario.
7. Devolver URL y resumen de campos.

## Body — tarea normal

```markdown
## Objetivo
…

## Criterios de aceptación
- [ ]

## Notas
…
```

## Body — agent-ready (obligatorio si Executor=agent)

```markdown
## Objetivo
…

## Criterios de aceptación
- [ ]

## Repo
owner/repo

## Zona del código
…

## Fuera de alcance
- …

## Cómo verificar
- [ ]
```

Si falta algún bloque del contrato agent-ready: no poner `Executor=agent` ni label `agent-ready`; crear como `me` y avisar.

## Reglas

- Domain=`personal` → nunca `Executor=agent`.
- Exactamente una label de categoría; no mezclar `código` + `contenido`.
- Si la tarea es demasiado grande, sugerir `create-functionality` en su lugar.
- Hablar en nombres; IDs solo vía reference.md.
- Si la categoría no existe en el repo destino, crearla (mismos nombres/colores que en reference.md) o avisar.
