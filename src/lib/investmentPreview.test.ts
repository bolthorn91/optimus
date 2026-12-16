import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  INVESTMENT_PREVIEW_STORAGE_KEY,
  forgetPreview,
  hashPreviewToken,
  isPreviewRequested,
  isValidPreviewToken,
  readPreviewSession,
  readPreviewToken,
  rememberPreview,
} from '@/lib/investmentPreview';

const HASH_OF_ABC = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

describe('vista previa del detalle de inversión', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  afterEach(() => {
    window.sessionStorage.clear();
  });

  it('lee el token del hash o de la query y reconoce la petición de vista previa', () => {
    expect(readPreviewToken('#preview=opv_demo')).toBe('opv_demo');
    expect(readPreviewToken('#preview=opv%2Ddemo')).toBe('opv-demo');
    expect(readPreviewToken('', '?preview=opv_query')).toBe('opv_query');
    expect(readPreviewToken('#inversion')).toBeNull();
    expect(readPreviewToken('', '?utm_source=ads')).toBeNull();
    expect(isPreviewRequested('#preview=opv_demo')).toBe(true);
    expect(isPreviewRequested('', '?preview=')).toBe(true);
    expect(isPreviewRequested('#inversion')).toBe(false);
  });

  it('compara el token por SHA-256 sin guardar el token en claro', async () => {
    expect(await hashPreviewToken('abc')).toBe(HASH_OF_ABC);
    expect(await isValidPreviewToken('abc', HASH_OF_ABC)).toBe(true);
    expect(await isValidPreviewToken('otro', HASH_OF_ABC)).toBe(false);
    expect(await isValidPreviewToken('abc', '')).toBe(false);
  });

  it('recuerda la vista previa solo durante la sesión de la pestaña', () => {
    expect(readPreviewSession()).toBe(false);
    rememberPreview();
    expect(window.sessionStorage.getItem(INVESTMENT_PREVIEW_STORAGE_KEY)).toBe('1');
    expect(readPreviewSession()).toBe(true);
    forgetPreview();
    expect(readPreviewSession()).toBe(false);
  });
});
