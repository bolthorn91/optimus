import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { INVESTMENT_DETAILS_ENABLED } from '@/content/investments';
import { isValidPreviewToken, readPreviewToken } from '@/lib/investmentPreview';

/**
 * Activa la vista previa del detalle de inversión con `?preview=<token>`. El token debe estar
 * en la URL y coincidir con `VITE_PREVIEW_TOKEN`; al quitarlo (o pulsar «Salir») la feature
 * vuelve a ocultarse.
 */
export function useInvestmentPreview(): { previewActive: boolean; exitPreview: () => void } {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const token = readPreviewToken(search);
  const previewActive = !INVESTMENT_DETAILS_ENABLED && isValidPreviewToken(token);

  const exitPreview = useCallback(() => {
    void navigate({ pathname, search: '' }, { replace: true });
  }, [navigate, pathname]);

  return { previewActive, exitPreview };
}
