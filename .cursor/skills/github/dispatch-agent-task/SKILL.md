---
name: dispatch-agent-task
description: >-
  Lanza un Cursor Cloud Agent desde una tarea agent-ready del Centro de control,
  comenta en la issue y mueve Status a In progress. Usar cuando el usuario pida
  enviar una card al agente, dispatch, o ejecutar una issue con Cloud Agent.
metadata:
  version: "1.0.0"
  domain: github
---

# dispatch-agent-task

Leer primero `github-board` (contrato + [reference.md](../github-board/reference.md)).

## Preconditions

Todas obligatorias; si falla alguna, corregir o rechazar — no lanzar:

- Domain = `code` (nunca issues de `agenda-personal`)
- `Executor` = agent
- Label `agent-ready`
- Status preferible `Ready` (o In progress si ya se reintentó)
- Body completo: objetivo, criterios de aceptación, repo, fuera de alcance, cómo verificar

## Launch (en orden)

### 1. Cloud Agents API (si existe `CURSOR_API_KEY`)

```bash
curl -sS -u "$CURSOR_API_KEY:" \
  -H "Content-Type: application/json" \
  -d "{
    \"prompt\": { \"text\": \"<prompt construido>\" },
    \"repos\": [{ \"url\": \"https://github.com/<owner>/<repo>\", \"startingRef\": \"main\" }]
  }" \
  https://api.cursor.com/v1/agents
```

Capturar agent id/URL. Docs: https://cursor.com/docs/cloud-agent/api/endpoints

### 2. Fallback manual

Si no hay key o la API falla:

1. Indicar abrir https://cursor.com/agents (o CLI con handoff `&` desde el repo).
2. Pegar el mismo prompt.
3. Pedir al usuario la URL del agente cuando arranque.

**No** afirmar éxito sin id/URL real.

## Prompt

```
Issue: <url>
Title: <title>

## Goal
…

## Acceptance criteria
…

## Out of scope
…

## How to verify
…

Open a PR when done. Keep the change scoped to this issue.
```

## Después del launch

1. Comentar en la issue de GitHub con el enlace/id del agente y un resumen de una línea.
2. Solo si el launch fue real: `Status` → In progress (IDs en reference.md).
3. Cuando haya PR: In review. Al merge: Done.

## No hacer

- No lanzar tareas personales.
- No inventar un launch fallido como exitoso.
- No cambiar Iteration aquí.
