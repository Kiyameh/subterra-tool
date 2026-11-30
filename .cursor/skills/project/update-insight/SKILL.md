---
name: update-insight
description: Registra insights breves en .cursor/context/insights.md ordenados por categorías, enfocados en oportunidades futuras y líneas deseables sin detallar implementación. Usar cuando el usuario pida documentar aprendizajes u oportunidades.
metadata:
  version: "1.0.0"
  domain: project
---

# Update Insight

## Objetivo

Mantener `.cursor/context/insights.md` como lista breve de oportunidades y aprendizajes orientados a futuro. Crear el archivo si no existe. No usar `context/insights.md` en la raíz del repo.

## Ejemplo de estructura por categorías (Adaptar al proyecto)

Ubicar cada insight en una de estas categorías:

- PRODUCTO
- ARQUITECTURA
- DATOS
- CALIDAD
- OPERACIÓN Y DEVEX
- COSTE Y RENDIMIENTO

## Formato de insight

```markdown
### INS-YYYYMMDD-XX — [Título breve]

- Contexto:
- Insight (futuro deseable):
- Impacto esperado:
- Prioridad sugerida: alta | media | baja
- Estado: idea | validación pendiente | validado
```

## Reglas clave

1. Debe ser breve (2-5 líneas útiles).
2. Debe expresar "qué sería deseable" o "qué se podría hacer en el futuro".
3. No incluir "cómo se implementa".
4. Las decisiones de implementación se delegan a conversaciones futuras con el agente.

## Ejemplo

```markdown
## COSTE Y RENDIMIENTO

### INS-20260425-01 — Reducir coste de contexto por sesión

- Contexto: Las conversaciones largas elevan tokens y degradan foco.
- Insight (futuro deseable): Sería deseable tener una rutina de compresión periódica del contexto operativo.
- Impacto esperado: menor consumo de tokens y mayor claridad en iteraciones largas.
- Prioridad sugerida: alta
- Estado: idea
```
