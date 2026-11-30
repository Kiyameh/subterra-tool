---
name: accessibility
description: Guía ligera para revisar accesibilidad web (WCAG AA) en subterra-tool (Next.js App Router, React, shadcn). Usar al diseñar o modificar componentes/páginas, formularios, navegación, modales y cualquier interacción de UI.
---

# Accesibilidad Web (A11y) en subterra-tool

Guía práctica y compacta para que **todas las interfaces cumplan como mínimo WCAG 2.1 AA** y sean usables con teclado, lector de pantalla y diferentes configuraciones visuales.

## Cuándo usar esta skill

Usar esta skill **de forma continua**, especialmente cuando:

- **Diseñas o modificas UI**: componentes React / shadcn, layouts, navegación.
- **Creas formularios**: login, registro, búsqueda, filtros, etc.
- **Implementas interacción compleja**: modales, diálogos, dropdowns, tabs, menús, sliders.
- **Revisas una vista antes de mergear**: PRs de UI, nuevas páginas, rediseños.

## Resultado esperado (mínimos obligatorios)

Para considerar una vista **aceptable**, deben cumplirse siempre:

- **Teclado**: todo es usable solo con teclado, sin trampas de foco.
- **Foco visible**: siempre hay indicador de foco claro y con contraste suficiente.
- **Texto alternativo**: todas las imágenes/íconos significativos tienen nombre accesible.
- **Formularios etiquetados**: ningún campo depende solo del `placeholder`.
- **Contraste**: texto y controles cumplen WCAG AA.
- **Estructura semántica**: HTML lógico (títulos, landmarks, roles nativos).

El resto de reglas mejoran calidad, pero estos son **no negociables**.

---

## Checklist rápida (para cada pantalla)

Pasa por esta lista antes de dar una UI por buena:

### 1. Estructura y semántica

- [ ] La página tiene `lang` correcto en `html` (por ejemplo `lang="es"`).
- [ ] Existe **un único `h1`** por página y la jerarquía de títulos es lógica (`h2`, `h3`…).
- [ ] Se usan elementos HTML nativos (`button`, `a`, `nav`, `main`, `header`, `footer`) en lugar de `div`/`span` con ARIA cuando sea posible.
- [ ] La navegación principal es consistente entre páginas y, si aplica, tiene `nav` con `aria-label` descriptivo.
- [ ] Hay un **enlace de salto** al contenido principal (`Skip to main content`) que aparece al recibir foco.

### 2. Imágenes, iconos y texto alternativo

- [ ] Todas las **imágenes con significado** tienen `alt` descriptivo.
- [ ] Las imágenes **decorativas** usan `alt=""` y/o `aria-hidden="true"`.
- [ ] Botones/iconos sin texto visible (hamburger menu, cerrar, etc.) tienen **nombre accesible** (`aria-label` o texto oculto).

### 3. Teclado y foco

- [ ] Todo lo que se puede hacer con ratón se puede hacer con **Tab / Shift+Tab + Enter/Espacio**.
- [ ] El orden de foco sigue el **orden visual** y no se manipula con `tabindex > 0`.
- [ ] Nunca se usa `outline: none` sin proporcionar un estilo de foco alternativo claro.
- [ ] Modales, diálogos y menús:
  - [ ] En modales, el foco se mueve dentro del modal al abrirse y se **encierra** ahí hasta cerrar.
  - [ ] Se puede cerrar con la tecla **Escape** y con el botón de cerrar.
  - [ ] Al cerrar, el foco vuelve a un elemento lógico (normalmente el disparador).

### 4. Formularios y errores

- [ ] Cada `input`, `select`, `textarea` tiene **label explícito o implícito** (nunca solo `placeholder`).
- [ ] Los campos obligatorios se indican con texto claro, no solo color.
- [ ] Los mensajes de error:
  - [ ] Están asociados al campo (`aria-describedby` o relación visual clara).
  - [ ] Se anuncian a lectores de pantalla (`role="alert"` o contenedor con `aria-live`).
  - [ ] Al enviar un formulario con errores, el foco va al **primer campo con error** o a un resumen accesible.

### 5. Color, contraste y movimiento

- [ ] El texto normal tiene contraste ≥ **4.5:1** con el fondo; texto grande (≥18px o ≥14px bold) ≥ **3:1**.
- [ ] Los **estados de foco/hover/activo** también mantienen contraste suficiente (≥3:1).
- [ ] La información nunca se transmite solo por color (añadir icono, texto o patrón).
- [ ] Las animaciones **respetan `prefers-reduced-motion`**: se desactivan o reducen para usuarios que lo prefieren.

### 6. ARIA y contenido dinámico

- [ ] Primero se usan elementos nativos; ARIA solo cuando no hay equivalente HTML.
- [ ] Cualquier componente personalizado (tabs, acordeones, menús, diálogos) sigue patrones ARIA conocidos:
  - `role="tablist"`, `role="tab"`, `role="tabpanel"` para pestañas.
  - `role="dialog"`, `aria-modal="true"` para modales.
- [ ] Cambios importantes de estado (notificaciones, resultados de búsqueda, envíos de formularios) se anuncian con **regiones vivas** (`aria-live="polite"` o `"assertive"`).

---

## Flujo recomendado durante el desarrollo

### Fase 1: Diseño / maquetación

- **Piensa en HTML semántico desde el principio**: define títulos, landmarks (`header`, `main`, `nav`, `footer`) y estructura de contenidos.
- Asegúrate de que la UI funciona en **mobile first** sin depender de efectos hover.
- Define desde diseño:
  - Colores con contraste AA.
  - Estados de foco visibles para todos los componentes interactivos.

### Fase 2: Implementación

Al implementar componentes React / shadcn:

- Usa siempre etiquetas nativas:
  - Enlaces de navegación → `a` con `href`.
  - Acciones → `button type="button"` (o `submit` en formularios).
- Cuando crees componentes complejos (tabs, dropdowns, modales), revisa:
  - Gestión de foco (entrada, movimiento, salida).
  - Eventos de teclado (Enter, Espacio, Escape, flechas cuando corresponda).
  - Atributos ARIA mínimos necesarios (no añadir atributos redundantes).

### Fase 3: Testing rápido

Para cada página/vista importante:

- **Test manual con teclado**:
  - Usa solo Tab / Shift+Tab, Enter y Espacio.
  - Comprueba que siempre sabes dónde está el foco.
  - Verifica que puedes abrir/cerrar modales, menús, dropdowns y activar todos los controles.
- **Zoom y responsive**:
  - Escala al menos al **200 %** y comprueba que el contenido sigue siendo usable (sin texto cortado o elementos inaccesibles).
- **Automatizado ligero** (cuando proceda):
  - Ejecuta un chequeo con **Lighthouse (categoría Accessibility)** o **axe DevTools** y corrige violaciones críticas:
    - Falta de `alt`, falta de labels, contraste insuficiente, problemas de foco, etc.

---

## Errores críticos a evitar (rompen accesibilidad)

Estos problemas deben considerarse **bloqueantes** antes de desplegar:

- **Falta de texto alternativo** en imágenes significativas o iconos de acción.
- **Campos de formulario sin label** asociado.
- **Controles inaccesibles por teclado** (solo clic de ratón o `onClick` sin soporte de teclado).
- **Trampas de teclado**: foco que no puede salir de un componente, o que desaparece.
- **Indicador de foco inexistente o demasiado sutil** (por ejemplo, eliminar `outline` sin alternativa clara).
- **Contraste insuficiente** en texto primario o controles interactivos.
- **Idioma de la página no definido** (`<html lang="…">` ausente o incorrecto).

---

## Cómo usar esta skill en una PR

Cuando revises una PR de UI:

1. **Identifica el alcance**: ¿qué componentes/páginas cambian?
2. **Aplica la checklist rápida** sobre esos componentes:
   - Semántica y estructura.
   - Teclado y foco.
   - Formularios y errores (si aplica).
   - Contraste y uso del color.
3. **Si hay tiempo**, ejecuta una pasada rápida con teclado y, opcionalmente, una herramienta automática.
4. **Marca explícitamente** en el comentario de revisión si los mínimos de accesibilidad se cumplen o no.

---

## Referencias externas útiles (no es necesario memorizarlas)

Usar estas referencias solo cuando se necesite más detalle:

- WCAG 2.1 / 2.2 Quick Reference (criterios por nivel A/AA/AAA).
- WAI-ARIA Authoring Practices (patrones para tabs, menús, diálogos, etc.).
- Documentación de axe-core y Lighthouse para interpretar violaciones automáticas.
