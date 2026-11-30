# Styling conventions

## Este repo

**Tailwind CSS** + variables de shadcn en `src/app/globals.css`. `cn` desde `@/lib/utils` (`export { cn } from "cn"`). Iconos Tabler.

**No uses:** CSS Modules, styled-components, archivos `*.module.css`, ni `className` de CSS clásico paralelo.

## Cuando usar

- Al definir reglas de estilos para componentes React.

## Reglas de estilo

- Utilidades Tailwind y tokens semanticos (`bg-background`, `text-muted-foreground`, `border-border`).
- `cn()` para clases condicionales.
- No valores hex arbitrarios si existe un token.
- Tokens vivos: `globals.css`. No copiar la tabla HSL del style-guide hasta un cambio de tema.

## Ejemplo correcto

```tsx
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  highlighted?: boolean;
}

const Card = ({ title, highlighted = false }: Props) => (
  <article
    className={cn(
      "rounded-lg border border-border bg-card p-4",
      highlighted && "border-primary",
    )}
  >
    <h2 className="text-lg font-medium text-foreground">{title}</h2>
  </article>
);

export default Card;
```

## Anti-patrones

- CSS Modules (`import styles from "./X.module.css"`).
- Mezclar varios paradigmas de estilos.
- `!important` como solucion habitual.
- Repetir hex en multiples archivos.

## Checklist rapida

- Solo Tailwind + tokens shadcn.
- `cn` para merges.
- Sin CSS Modules.
