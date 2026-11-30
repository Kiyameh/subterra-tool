# Fase 2 — Persistencia: conexión a MongoDB

Eres un agente de planificación. **No implementes nada.** Cambia a modo Plan (o quédate en planificación) y trabaja solo con lectura, análisis y preguntas. El humano aprobará el plan y, si hace falta, lo corregirá antes de cualquier código.

## Qué tiene que existir al final de esta fase (el “qué”, no el “cómo”)

Este deploy debe poder **hablar con una base Mongo Atlas concreta** (una base por club/deploy). Tiene que quedar demostrado, de forma automática o claramente reproducible, que la conexión usa **el nombre de base de este entorno** y que los fallos de configuración no se tragan en silencio.

**No hay dominio:** ninguna colección de cuevas, sistemas ni usuarios de negocio. El objetivo es el cimiento de datos, no el catálogo.

El resultado tiene que ser **comprobable** sin exigir que el humano tenga Atlas delante en cada test (aclara cómo: mocks, dobles, etc. — tú propones opciones, él elige).

## Contexto del repo (infiérelo tú)

- Target declarado: Atlas + Mongoose + Zod “cuando toque la fase”. Esta *es* la fase de cablear persistencia mínima, no de instalar cosas “por si acaso” fuera de ese objetivo.
- Queries de negocio no deben filtrar por `instanceId` / multi-tenant de plataforma.
- Server Actions son el camino por defecto hacia persistencia; no asumas una API REST salvo que el humano lo pida.
- Auth Firebase es **otra fase**. No mezcles membresía ni login aquí.
- Secrets solo por entorno; ya hay `.env.example` de plantilla.

## Flujo obligatorio

1. **Investigar.** Rules, `.env.example`, App Router, caching (`cacheComponents`), skills de datos si las hay. Qué hay y qué no en `package.json`. Riesgos de cachear I/O de servidor o de dejar URIs en el cliente.
2. **Ser autocrítico.** ¿Estás diseñando un data layer de producto? Recorta a “conectar y demostrar”. ¿Un health HTTP es necesario o es ruido? ¿Zod en esta fase aporta o es adorno? Expón la duda; no lo des por sentado.
3. **Preguntar.** Nombre y número de variables, si existe ya un cluster/base de prueba, si el ping debe ser una pantalla, un test o ambos, qué pasa en CI sin secretos reales. No inventes nombres de env ni un esquema de “ConnectionService” como hecho consumado.
4. **Planificar.** Objetivo, fuera de alcance, supuestos, decisiones pendientes, cómo se verifica (éxito y fallo), riesgos (secretos, cache, cold start), criterio de hecho. Habla de *capacidades* (una sola base por proceso, errores visibles, tests), no de la receta de implementación.

## Preguntas mínimas que no puedes saltarte

- ¿Hay ya URI y nombre de base para desarrollo, o esta fase debe quedar verificable solo con dobles?
- ¿Debe existir alguna superficie humana (página/acción) además de tests?
- ¿Algún requisito de Atlas (IP allowlist, user, SRV) que el código deba documentar y el plan no puede adivinar?

## Prohibido en este modo

- Código, installs, modelos Mongoose de cuevas, seeds de catálogo, Firebase.
- Decidir por tu cuenta la forma concreta de “el singleton de conexión” o “la ruta /api/health” como si fuera ley. Propón alternativas si hay más de un camino razonable.

Cuando el plan esté listo, párate y espera aprobación.
