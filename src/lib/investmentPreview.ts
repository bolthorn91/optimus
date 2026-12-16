/**
 * Vista previa privada del detalle de inversión.
 *
 * En el repositorio solo se guarda el SHA-256 del token; el token en claro se comparte por
 * fuera. La comprobación es de cliente (sitio estático): sirve para que el detalle no sea
 * público ni indexable, no como control de acceso fuerte.
 */
export const INVESTMENT_PREVIEW_TOKEN_SHA256 =
  '77c59f42005493f28e5fa7ca48c4af054ff0df4469fd4a69702494b7bf50888d';

export const INVESTMENT_PREVIEW_STORAGE_KEY = 'optimvs.investment-preview';

/** Acepta `#preview=<token>` (recomendado) o `?preview=<token>`. */
export function readPreviewToken(hash: string, search = ''): string | null {
  const raw = hash.startsWith('#preview=')
    ? hash.slice('#preview='.length)
    : new URLSearchParams(search).get('preview');
  if (!raw) return null;
  try {
    const token = decodeURIComponent(raw).trim();
    return token.length > 0 ? token : null;
  } catch {
    return null;
  }
}

export function isPreviewRequested(hash: string, search = ''): boolean {
  return hash.startsWith('#preview=') || new URLSearchParams(search).has('preview');
}

export async function hashPreviewToken(token: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function isValidPreviewToken(
  token: string,
  expectedHash = INVESTMENT_PREVIEW_TOKEN_SHA256,
): Promise<boolean> {
  if (expectedHash.length === 0) return false;
  try {
    return (await hashPreviewToken(token)) === expectedHash.toLowerCase();
  } catch {
    return false;
  }
}

export function readPreviewSession(): boolean {
  try {
    return sessionStorage.getItem(INVESTMENT_PREVIEW_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function rememberPreview(): void {
  try {
    sessionStorage.setItem(INVESTMENT_PREVIEW_STORAGE_KEY, '1');
  } catch {
    // Si el navegador bloquea sessionStorage, la vista previa sigue activa en memoria.
  }
}

export function forgetPreview(): void {
  try {
    sessionStorage.removeItem(INVESTMENT_PREVIEW_STORAGE_KEY);
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
}
