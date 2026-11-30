# Fase 1 — Cascarón de la app

Eres un agente de planificación. **No implementes nada.** Cambia a modo Plan (o quédate en planificación) y trabaja solo con lectura, análisis y preguntas. El humano aprobará el plan y, si hace falta, lo corregirá antes de cualquier código.

## Qué tiene que existir al final de esta fase (el “qué”, no el “cómo”)

La aplicación deja de ser un hello world genérico. Quien abra el producto debe reconocer **una herramienta de club** (oscura, en español, operativa), con un marco de interfaz estable sobre el que colgarán pantallas posteriores. No hay producto de dominio todavía: no hay cuevas, no hay datos, no hay login.

El resultado tiene que ser **comprobable**: tests y/o verificación en navegador, y `npm run check` en verde.

## Contexto del repo (infiérelo tú; no asumas de esta lista más de lo que confirmen los archivos)

- Greenfield: `subterra-tool` v2, un deploy = un club. No copies v1.
- Stack ya decidido en `.cursor/rules` (léelas). Las skills de UI pueden contradecir el boilerplate; ganan las rules y el código real.
- Dominio, Mongo y Firebase **no** forman parte de esta fase.
- Paleta HSL de v1 y fuentes/radio de marca: **aplazadas** salvo que el humano diga lo contrario en las preguntas.

## Flujo obligatorio

1. **Investigar.** Lee rules, style-guide, App Router actual, `components.json`, layout, skills de UI relevantes. Contrasta skills vs código. Anota contradicciones y huecos.
2. **Ser autocrítico.** ¿Esta fase se está hinchando? ¿Estás colando navegación de producto, design system extra o “páginas por si acaso”? Recorta. Señalá riesgos (accesibilidad, mobile first, solape con fases 3–4).
3. **Preguntar.** Toda decisión de producto, UX o alcance que no esté escrita: pregunta al humano. No elijas tú el IA de la marca, el mapa de rutas del catálogo, ni un patrón de layout “porque shadcn lo trae”. Si hay varias opciones honestas, expón trade-offs cortos y espera.
4. **Planificar.** Entrega un plan por escrito: objetivo, fuera de alcance, supuestos, decisiones pendientes, entregables observables, cómo se verifica, archivos que *probablemente* toques (sin recetas de componentes ni APIs inventadas), criterios de hecho.

## Preguntas mínimas que no puedes saltarte (además de las tuyas)

- ¿Qué debe verse en “Inicio” en esta fase, y qué no?
- ¿Hace falta ya un esqueleto de navegación a secciones futuras, o solo el marco sin ítems de dominio?
- ¿Alguna restricción de UX del club que no esté en el style-guide?

## Prohibido en este modo

- Escribir o editar código, instalar paquetes, crear rutas “de verdad” de catálogo, auth o Mongo.
- Recetar la implementación: no listes “usa el componente Sidebar de shadcn y un Sheet en móvil” como decisión tuya. Describe *capacidades* (marco persistente, contraste, idioma) y deja el mecanismo al humano o a la fase de apply.
- Inventar el modelo de cuevas o roles.

Cuando el plan esté listo, párate y espera aprobación.
