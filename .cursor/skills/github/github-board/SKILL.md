---
name: github-board
description: >-
  Contrato del tablero Centro de control (jerarquía, campos, vistas, WIP, IDs).
  Usar al operar el board, antes de create-task / create-functionality / plan-week /
  dispatch-agent-task, o cuando el usuario pregunte cómo está montado el sistema.
metadata:
  version: "1.0.0"
  domain: github
  requires: gh CLI con scopes repo+project
---

# github-board — Centro de control

## Source of truth

| Piece | Value |
| --- | --- |
| Board | [Centro de control](https://github.com/users/Kiyameh/projects/9) |
| Hub (issues personales) | `Kiyameh/agenda-personal` |
| Issues de código | Repo del código (`metalicas-irati`, `agents-utils`, …) |
| Jerarquía | Campo `Project` → Funcionalidad (issue padre) → Tarea (sub-issue) |
| Unidad semanal | Solo las **tareas** llevan `Iteration` |
| WIP blando | 5–7 tareas por iteración |

IDs opacos y snippets GraphQL: [reference.md](reference.md). Actualizar ese archivo si cambia la estructura del Project.

## Tools

```bash
export PATH="$HOME/.local/bin:$PATH"
```

`gh` con scopes `repo`, `project`, `read:org`.

## Campos

| Campo | Valores |
| --- | --- |
| Status | Backlog, Ready, In progress, In review, Done |
| Project | metalicas-irati, agents-utils, casa, admin |
| Iteration | Week N |
| Executor | me, agent |
| Domain | code, personal |

## Labels de categoría

Toda funcionalidad o tarea lleva **exactamente una** de estas labels de issue (además de `type:*`):

| Label | Uso |
| --- | --- |
| `código` | Trabajo de desarrollo / ingeniería |
| `contenido` | Copy, media, editorial, SEO, etc. |
| `otros` | Admin, casa, misc (default si no encaja) |

Detalles en [reference.md](reference.md). No confundir con el campo `Domain` (`code` | `personal`): Domain elige el repo; la categoría clasifica el tipo de trabajo.

## Vistas

1. **This week** — board, `iteration:@current`
2. **Backlog by project** — sin iteración, no Done
3. **Agent queue** — `executor:agent` + `status:Ready`
4. **Overflow** — sin iteración, no Done/Ready

## Skills del flujo

| Skill | Uso |
| --- | --- |
| `create-functionality` | Issue padre |
| `create-task` | Tarea / sub-issue |
| `plan-week` | Proponer y asignar iteración (con OK del usuario) |
| `dispatch-agent-task` | Lanzar Cloud Agent desde card agent-ready |

## Contrato agent-ready

`Executor=agent` + label `agent-ready` solo si Domain=`code` y el body tiene: objetivo, criterios de aceptación, repo (+ zona), fuera de alcance, cómo verificar. Las personales nunca van a agent.

## Sync de estado (ligero)

| Evento | Status |
| --- | --- |
| Trabajo empezado | In progress |
| PR abierto | In review |
| PR mergeado / issue cerrado | Done |

## Reglas

- Un solo Project global. No crear un Project por repo para el planning semanal.
- Hablar en nombres (`metalicas-irati`, `Week 48`); traducir a IDs con [reference.md](reference.md).
- Nunca escribir `Iteration` sin aprobación explícita del usuario (`plan-week`).
- Las funcionalidades no entran en la iteración.
- No usar milestones como sprints.
