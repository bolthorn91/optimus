/**
 * Vista previa de features todavía no públicas.
 *
 * El token se copia de `PREVIEW_TOKEN` (en `.env`, solo para el equipo) y se pega en la URL como
 * `?preview=<token>`. La app no lee el entorno: valida la firma ECDSA del token con la clave
 * pública incluida aquí abajo. Así el token no está en el repositorio y la vista previa funciona
 * sin configurar nada en el hosting. El sitio sigue siendo estático: los datos de la ficha sí
 * viajan en el bundle.
 */
const PREVIEW_TOKEN_PREFIX = 'opv1';
const PREVIEW_SCOPE = 'investment-preview';

const PREVIEW_PUBLIC_KEY: JsonWebKey = {
  kty: 'EC',
  crv: 'P-256',
  x: 'iEIIUDzNlLTsgouvDWgVCTHkKtmOHnPw0ce2bmozKKI',
  y: 'i5GCsLJSIfYO-ynUqUKkMAnGdtthCDqIU4S38hIJxmE',
};

export function readPreviewToken(search = ''): string | null {
  const token = new URLSearchParams(search).get('preview');
  if (!token) return null;
  const trimmed = token.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function isPreviewRequested(search = ''): boolean {
  return new URLSearchParams(search).has('preview');
}

function base64UrlToBytes(value: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null;
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const withPadding = padded + '='.repeat((4 - (padded.length % 4)) % 4);
  try {
    const raw = atob(withPadding);
    const bytes = new Uint8Array(new ArrayBuffer(raw.length));
    for (let index = 0; index < raw.length; index += 1) {
      bytes[index] = raw.charCodeAt(index);
    }
    return bytes;
  } catch {
    return null;
  }
}

export async function isValidPreviewToken(
  token: string | null,
  publicKey: JsonWebKey = PREVIEW_PUBLIC_KEY,
): Promise<boolean> {
  if (token === null) return false;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== PREVIEW_TOKEN_PREFIX) return false;

  const payload = parts[1];
  const signature = parts[2];
  if (!payload || !signature) return false;
  const payloadBytes = base64UrlToBytes(payload);
  const signatureBytes = base64UrlToBytes(signature);
  if (!payloadBytes || !signatureBytes) return false;

  try {
    const claims: unknown = JSON.parse(new TextDecoder().decode(payloadBytes));
    if (
      typeof claims !== 'object' ||
      claims === null ||
      (claims as { scope?: unknown }).scope !== PREVIEW_SCOPE ||
      (claims as { v?: unknown }).v !== 1
    ) {
      return false;
    }
    const key = await globalThis.crypto.subtle.importKey(
      'jwk',
      publicKey,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify'],
    );
    return await globalThis.crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      key,
      signatureBytes,
      new TextEncoder().encode(`${PREVIEW_TOKEN_PREFIX}.${payload}`),
    );
  } catch {
    return false;
  }
}
