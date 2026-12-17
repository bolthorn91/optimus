import { describe, expect, it } from 'vitest';

import { isPreviewRequested, readPreviewToken } from '@/lib/investmentPreview';

describe('vista previa del detalle de inversión', () => {
  it('lee el valor de preview de la query', () => {
    expect(readPreviewToken('?preview=opv_demo')).toBe('opv_demo');
    expect(readPreviewToken('?preview=opv%2Ddemo')).toBe('opv-demo');
    expect(readPreviewToken('?utm_source=ads&preview=opv_ads')).toBe('opv_ads');
    expect(readPreviewToken('?preview=equipo')).toBe('equipo');
  });

  it('no activa la vista previa si el parámetro falta o está vacío', () => {
    expect(readPreviewToken('')).toBeNull();
    expect(readPreviewToken('?preview=')).toBeNull();
    expect(readPreviewToken('?preview=%20')).toBeNull();
    expect(readPreviewToken('?utm_source=ads')).toBeNull();
  });

  it('reconoce la petición de preview para marcar noindex', () => {
    expect(isPreviewRequested('?preview=equipo')).toBe(true);
    expect(isPreviewRequested('?preview=')).toBe(true);
    expect(isPreviewRequested('?utm_source=ads')).toBe(false);
  });
});
