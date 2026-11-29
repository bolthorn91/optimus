import { CONTACT } from '@/content/contact';
import { joinUrl } from '@/lib/meta';

export interface OrganizationPlace {
  '@type': 'Place';
  name: string;
}

export interface OrganizationSchema {
  '@context': 'https://schema.org';
  '@type': 'Organization';
  name: string;
  alternateName: string;
  url: string;
  logo: string;
  telephone: string;
  email: string;
  sameAs: readonly string[];
  location: readonly OrganizationPlace[];
}

export function organizationSchema(siteUrl: string): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'OPTIMVS Capital Protegido',
    alternateName: 'Optimus Capital Protegido',
    url: siteUrl.replace(/\/+$/, '') + '/',
    logo: joinUrl(siteUrl, '/brand/optimvs-capital-protegido-logo.png'),
    telephone: CONTACT.spainPhone.href.replace(/^tel:/, ''),
    email: CONTACT.email.value,
    sameAs: CONTACT.socials.links.map((link) => link.href),
    location: [
      { '@type': 'Place', name: 'España' },
      { '@type': 'Place', name: 'Argentina' },
    ],
  };
}
