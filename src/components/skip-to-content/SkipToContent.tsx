/**
 * @description `id` del `<main>` del app shell; destino del enlace de salto.
 */
export const MAIN_CONTENT_ID = "contenido-principal";

/**
 * @description Enlace de salto al contenido para quien navega con teclado. Se usa en el app shell.
 */
export function SkipToContent() {
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 text-sm font-medium focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-2"
    >
      Saltar al contenido
    </a>
  );
}
