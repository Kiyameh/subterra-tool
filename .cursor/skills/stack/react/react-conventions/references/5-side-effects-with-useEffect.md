# Side effects with useEffect

## Este repo

No uses `useEffect` para cargar datos del club (`fetch("/api/...")`). Eso va por Server Component / Server Action. `useEffect` queda para timers, listeners, storage y otras sincronizaciones externas.

## Cuando usar

- Para sincronizar el componente con sistemas externos (timers, listeners, storage).
- Cuando necesitas ejecutar cleanup al desmontar o al cambiar dependencias.

## Cuando NO usar

- Para transformar datos que pueden calcularse durante el render.
- Para manejar eventos de usuario directos (usar handlers).
- Para inicializar estado derivado de props en cada render.
- Para pedir datos del club a una API REST desde el cliente.

## Reglas de estilo

- Priorizar React moderno: primero intentar resolver sin `useEffect`.
- Mantener un solo objetivo por efecto (un efecto = una responsabilidad).
- Incluir todas las dependencias reales del efecto.
- Declarar funciones usadas solo por el efecto dentro del propio `useEffect`.
- Implementar cleanup siempre que haya suscripciones, timers o tareas cancelables.
- Usar guard clauses al inicio del efecto para cortar casos invalidos.

## Ejemplo correcto

```tsx
import { useEffect, useState } from "react";

const Clock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  return <p>{now.toLocaleTimeString("es")}</p>;
};

export default Clock;
```

## Anti-patrones

- `useEffect` + `fetch("/api/...")` para datos del club.
- `useEffect` para logica que puede vivir en render o en un handler.
- Efectos enormes con multiples responsabilidades.
- Omitir dependencias para "forzar" comportamiento.
- No limpiar listeners/timers, provocando fugas.
- Hacer `setState` en bucle por dependencias mal definidas.

## Checklist rapida

- El efecto sincroniza algo externo (no datos del club).
- Dependencias completas y correctas.
- Guard clauses para casos no validos.
- Cleanup implementado si aplica.
- Sin logica de evento dentro del efecto.
