import { useEffect, useState } from 'react';
import { Link } from 'react-router';

import {
  readConsent,
  rememberConsent,
  updateGoogleConsent,
  type ConsentChoice,
} from '@/lib/consent';

import './consent-banner.css';

export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | null>(() => readConsent());

  useEffect(() => {
    const stored = readConsent();
    if (stored !== null) updateGoogleConsent(stored);
  }, []);

  if (choice !== null) return null;

  function decide(next: ConsentChoice): void {
    rememberConsent(next);
    updateGoogleConsent(next);
    setChoice(next);
  }

  return (
    <aside aria-label="Preferencias de cookies" className="consent-banner" data-cookie-banner>
      <div className="consent-banner__inner">
        <p className="consent-banner__eyebrow">Cookies de analítica</p>
        <p className="consent-banner__copy">
          Usamos Google Analytics para entender cómo se utiliza el sitio y mejorarlo. No se instalan
          cookies de analítica hasta que usted acepta.{' '}
          <Link aria-label="Más información sobre las cookies" to="/politica-de-cookies">
            Política de cookies
          </Link>
        </p>
        <div className="consent-banner__actions">
          <button
            type="button"
            onClick={() => {
              decide('rejected');
            }}
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => {
              decide('accepted');
            }}
          >
            Aceptar
          </button>
        </div>
      </div>
    </aside>
  );
}
