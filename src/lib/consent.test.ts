import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  CONSENT_STORAGE_KEY,
  readConsent,
  rememberConsent,
  updateGoogleConsent,
} from '@/lib/consent';

describe('consentimiento de analítica', () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete window.gtag;
    delete window.dataLayer;
  });

  afterEach(() => {
    window.localStorage.clear();
    delete window.gtag;
    delete window.dataLayer;
  });

  it('lee, guarda y recupera la elección', () => {
    expect(readConsent()).toBeNull();
    rememberConsent('accepted');
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe('accepted');
    expect(readConsent()).toBe('accepted');
    rememberConsent('rejected');
    expect(readConsent()).toBe('rejected');
  });

  it('actualiza Google Consent Mode al aceptar', () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    updateGoogleConsent('accepted');
    expect(gtag).toHaveBeenCalledWith('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
  });

  it('usa dataLayer si gtag todavía no está disponible', () => {
    updateGoogleConsent('rejected');
    expect(window.dataLayer).toContainEqual([
      'consent',
      'update',
      {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
      },
    ]);
  });
});
