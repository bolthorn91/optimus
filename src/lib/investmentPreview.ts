import { readEnv } from '@/lib/env';

/**
 * Vista previa de features todavía no públicas.
 *
 * El token se configura en `VITE_PREVIEW_TOKEN` y se pasa explícitamente en la URL como
 * `?preview=<token>`. Al ser una variable VITE_* viaja en el bundle: sirve para ocultar la
 * feature al visitante normal, no como secreto criptográfico.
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
