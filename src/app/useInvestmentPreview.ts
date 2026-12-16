import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';

import { INVESTMENT_DETAILS_ENABLED } from '@/content/investments';
import {
  forgetPreview,
  isPreviewRequested,
  isValidPreviewToken,
  readPreviewSession,
  readPreviewToken,
  rememberPreview,
} from '@/lib/investmentPreview';

/**
 * Activa la vista previa del detalle de inversión con un token en la URL. La sesión recuerda
 * la activación para que navegar por anclas no vuelva a ocultar la sección.
 */
export function useInvestmentPreview(): { previewActive: boolean; exitPreview: () => void } {
  const { hash, pathname, search } = useLocation();
  const navigate = useNavigate();
  const [preview, setPreview] = useState(() => !INVESTMENT_DETAILS_ENABLED && readPreviewSession());

  useEffect(() => {
    if (INVESTMENT_DETAILS_ENABLED || preview) return;
    const token = readPreviewToken(hash, search);
    if (token === null) return;

    let cancelled = false;
    void isValidPreviewToken(token).then((valid) => {
      if (cancelled || !valid) return;
      rememberPreview();
      setPreview(true);
    });
    return () => {
      cancelled = true;
    };
  }, [hash, search, preview]);

  const exitPreview = useCallback(() => {
    forgetPreview();
    setPreview(false);
    if (isPreviewRequested(hash, search)) {
      void navigate({ pathname, search: '' }, { replace: true });
    }
  }, [hash, navigate, pathname, search]);

  return { previewActive: preview, exitPreview };
}
