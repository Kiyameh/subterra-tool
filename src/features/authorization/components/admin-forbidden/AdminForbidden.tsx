/**
 * @description Mensaje cuando hay membresía pero no rol de administración.
 */
export function AdminForbidden() {
  return (
    <section aria-labelledby="admin-forbidden-heading">
      <h1
        id="admin-forbidden-heading"
        className="text-xl font-semibold tracking-tight"
      >
        Sin permiso
      </h1>
      <p className="text-muted-foreground mt-3 max-w-prose text-sm">
        Esta vista es solo para quien administra el club.
      </p>
    </section>
  );
}
