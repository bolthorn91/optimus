import { describe, expect, it } from 'vitest';

import { isPreviewRequested, isValidPreviewToken, readPreviewToken } from '@/lib/investmentPreview';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

async function createSignedToken(scope = 'investment-preview') {
  const { publicKey, privateKey } = await crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify'],
  );
  const publicJwk = await crypto.subtle.exportKey('jwk', publicKey);
  const payload = toBase64Url(
    new TextEncoder().encode(JSON.stringify({ v: 1, scope, iat: '2026-12-17' })),
  );
  const signingInput = `opv1.${payload}`;
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privateKey,
    new TextEncoder().encode(signingInput),
  );
  return {
    token: `${signingInput}.${toBase64Url(new Uint8Array(signature))}`,
    publicJwk,
  };
}

describe('vista previa del detalle de inversión', () => {
  it('lee el token de la query y reconoce la petición de vista previa', () => {
    expect(readPreviewToken('?preview=opv_demo')).toBe('opv_demo');
    expect(readPreviewToken('?preview=opv%2Ddemo')).toBe('opv-demo');
    expect(readPreviewToken('?utm_source=ads&preview=opv_ads')).toBe('opv_ads');
    expect(readPreviewToken('?preview=')).toBeNull();
    expect(readPreviewToken('?preview=%20')).toBeNull();
    expect(readPreviewToken('')).toBeNull();
    expect(isPreviewRequested('?preview=opv_demo')).toBe(true);
    expect(isPreviewRequested('?preview=')).toBe(true);
    expect(isPreviewRequested('?utm_source=ads')).toBe(false);
  });

  it('acepta un token firmado con el alcance correcto y rechaza manipulados', async () => {
    const { token, publicJwk } = await createSignedToken();
    expect(await isValidPreviewToken(token, publicJwk)).toBe(true);

    const parts = token.split('.');
    const [prefix = '', , signaturePart = ''] = parts;
    const tamperedPayload = toBase64Url(
      new TextEncoder().encode(JSON.stringify({ v: 1, scope: 'otra-cosa', iat: '2026-12-17' })),
    );
    expect(
      await isValidPreviewToken(`${prefix}.${tamperedPayload}.${signaturePart}`, publicJwk),
    ).toBe(false);

    const tamperedSignature =
      signaturePart.slice(0, -2) + (signaturePart.endsWith('AA') ? 'BB' : 'AA');
    expect(
      await isValidPreviewToken(`${prefix}.${parts[1] ?? ''}.${tamperedSignature}`, publicJwk),
    ).toBe(false);
  });

  it('rechaza tokens con otro alcance, vacíos o con formato inválido', async () => {
    const { token, publicJwk } = await createSignedToken('otro-alcance');
    expect(await isValidPreviewToken(token, publicJwk)).toBe(false);
    expect(await isValidPreviewToken(null, publicJwk)).toBe(false);
    expect(await isValidPreviewToken('', publicJwk)).toBe(false);
    expect(await isValidPreviewToken('opv1.solo-dos-partes', publicJwk)).toBe(false);
    expect(await isValidPreviewToken('opv1.@@@.@@@', publicJwk)).toBe(false);
  });
});
