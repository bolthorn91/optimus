import { readEnv } from '@/lib/env';

/**
 * Vista previa de features todavía no públicas.
 *
 * `VITE_PREVIEW_TOKEN` es la fuente del token para que el equipo lo copie; la feature solo se
 * activa si ese mismo valor se pasa explícitamente en la URL como `?preview=<token>`. El valor
 * de entorno por sí solo no abre la vista previa. Al ser `VITE_*`, viaja en el bundle: no es un
 * secreto criptográfico.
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

export function configuredPreviewToken(): string | undefined {
  return readEnv('VITE_PREVIEW_TOKEN');
}

export function isValidPreviewToken(
  token: string | null,
  expected = configuredPreviewToken(),
): boolean {
  if (token === null || expected === undefined || expected.length === 0) return false;
  return token === expected;
}
