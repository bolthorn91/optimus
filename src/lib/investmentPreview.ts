/**
 * Vista previa de features todavía no públicas.
 *
 * No hay token guardado en el repositorio ni en el entorno: la vista previa se activa con la
 * presencia de `?preview=<valor>` en la URL. Es un interruptor de URL, no autenticación.
 */
export function readPreviewToken(search = ''): string | null {
  const token = new URLSearchParams(search).get('preview');
  if (!token) return null;
  const trimmed = token.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function isPreviewRequested(search = ''): boolean {
  return new URLSearchParams(search).has('preview');
}
