import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { INVESTMENT_DETAILS_ENABLED } from '@/content/investments';
import { readPreviewToken } from '@/lib/investmentPreview';

/**
 * Activa la vista previa del detalle de inversión con `?preview=<valor>`. El parámetro debe
 * estar presente en la URL; al quitarlo (o pulsar «Salir») la feature vuelve a ocultarse.
 */
export function useInvestmentPreview(): { previewActive: boolean; exitPreview: () => void } {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const previewActive = !INVESTMENT_DETAILS_ENABLED && readPreviewToken(search) !== null;

  const exitPreview = useCallback(() => {
    void navigate({ pathname, search: '' }, { replace: true });
  }, [navigate, pathname]);

  return { previewActive, exitPreview };
}
