# Async data and fetching

## Este repo

Carga y mutación de datos del club: **Server Components** (lectura en el servidor) y **Server Actions** (mutaciones / lecturas disparadas por la UI). No uses `useEffect` + `fetch("/api/...")` ni Route Handlers para eso, salvo que la tarea pida una API HTTP.

Auth, Mongo y Zod se añaden cuando toque esa fase. Los ejemplos de abajo no asumen que ya existan.

## Cuando usar

- Para cargar datos remotos y reflejar estados de carga/error/success en el cliente alrededor de una action.
- Cuando una vista depende de informacion del servidor.

## Cuando NO usar

- Para datos estaticos o ya disponibles en props del Server Component.
- Para duplicar fetches que ya resuelve el servidor.

## Reglas de estilo

- Preferir leer en el Server Component y pasar datos como props.
- En cliente, estado async minimo alrededor de la action: `isPending`, `error`.
- Tipar el resultado de la action en TypeScript.
- No cachear mutaciones.

## Ejemplo correcto (lectura en servidor)

```tsx
import { listItems } from "@/lib/items/actions";

const ItemsView = async () => {
  const items = await listItems();

  if (!items.length) return <p>Sin datos</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
};

export default ItemsView;
```

`listItems` es una Server Action (o función de servidor). No existe todavía un modelo de dominio cerrado: nómbrala según la tarea actual.

## Anti-patrones

- `useEffect` + `fetch("/api/...")` para datos del club.
- No manejar error al llamar una action desde un formulario cliente.
- Mutar data existente en vez de reemplazar estado de forma inmutable.

## Checklist rapida

- Datos del club entran por servidor, no por fetch cliente.
- Estados async claros si hay pending en cliente.
- Respuesta tipada.
