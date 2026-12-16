export type ConsentChoice = 'accepted' | 'rejected';

export const CONSENT_STORAGE_KEY = 'optimvs.analytics-consent';

/** El consentimiento es una preferencia técnica; si el navegador bloquea el almacenamiento, no rompe la página. */
export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return null;
  }
}

export function rememberConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Sin almacenamiento la elección vive solo en memoria durante esta visita.
  }
}

/**
 * GTM carga el contenedor con Consent Mode denegado por defecto. Solo se concede
 * `analytics_storage` cuando la persona acepta; las cookies de publicidad siguen denegadas.
 */
export function updateGoogleConsent(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  const state = {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: choice === 'accepted' ? 'granted' : 'denied',
  };
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', state);
    return;
  }
  window.dataLayer.push(['consent', 'update', state]);
}
