import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { INVESTMENT_DETAILS_ENABLED } from '@/content/investments';
import { isValidPreviewToken, readPreviewToken } from '@/lib/investmentPreview';

/**
 * Activa la vista previa del detalle de inversión con `?preview=<token>`. El token firmado se
 * valida contra la clave pública; al quitarlo de la URL (o pulsar «Salir») la feature se oculta.
 */
export function useInvestmentPreview(): { previewActive: boolean; exitPreview: () => void } {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const token = readPreviewToken(search);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);

  useEffect(() => {
    if (INVESTMENT_DETAILS_ENABLED || token === null) return;
    let cancelled = false;
    void isValidPreviewToken(token).then((valid) => {
      if (!cancelled && valid) setVerifiedToken(token);
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const previewActive = !INVESTMENT_DETAILS_ENABLED && token !== null && verifiedToken === token;

  const exitPreview = useCallback(() => {
    void navigate({ pathname, search: '' }, { replace: true });
  }, [navigate, pathname]);

  return { previewActive, exitPreview };
}
