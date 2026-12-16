import type { LegalDocument } from './types';

export const LEGAL_COOKIES: LegalDocument = {
  id: 'cookies',
  title: 'Política de cookies',
  sections: [
    {
      id: 'analitica',
      heading: 'Medición con Google Tag Manager y Google Analytics',
      paragraphs: [
        'El sitio utiliza Google Tag Manager (contenedor GTM-W9XRL4ZB) para cargar Google Analytics 4. Google Tag Manager no instala cookies por sí mismo; las cookies de analítica las instala Google Analytics solo si usted acepta.',
        'La finalidad es medir el uso del sitio, conocer qué páginas y contenidos resultan útiles y mejorar la experiencia. La base legal es su consentimiento. El proveedor es Google Ireland Limited y el tratamiento puede implicar una transferencia internacional a Google en Estados Unidos.',
      ],
    },
    {
      id: 'inventario',
      heading: 'Inventario',
      paragraphs: [
        'Cookies técnicas: este sitio no instala cookies técnicas propias. Cookies de analítica (solo con su consentimiento): `_ga` y `_ga_<ID>`, de Google Analytics 4, con una duración de hasta dos años, para distinguir usuarios y mantener el estado de la sesión.',
        'Puede aceptar o rechazar estas cookies desde el aviso que aparece al entrar en el sitio. Si las rechaza, no se instalan cookies de analítica. También puede borrarlas o bloquearlas desde la configuración de su navegador.',
      ],
    },
  ],
};
