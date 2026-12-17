import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  configuredPreviewToken,
  isPreviewRequested,
  isValidPreviewToken,
  readPreviewToken,
} from '@/lib/investmentPreview';

describe('vista previa del detalle de inversión', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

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

  it('solo acepta el token que coincide con VITE_PREVIEW_TOKEN', () => {
    vi.stubEnv('VITE_PREVIEW_TOKEN', 'env-token');
    expect(configuredPreviewToken()).toBe('env-token');
    expect(isValidPreviewToken('env-token')).toBe(true);
    expect(isValidPreviewToken('otro')).toBe(false);
    expect(isValidPreviewToken(null)).toBe(false);
  });

  it('sin token en el entorno no hay vista previa', () => {
    vi.stubEnv('VITE_PREVIEW_TOKEN', '');
    expect(configuredPreviewToken()).toBeUndefined();
    expect(isValidPreviewToken('cualquiera')).toBe(false);
  });
});
