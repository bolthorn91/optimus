/**
 * Única fuente de datos de contacto (I2, D9). Footer y formulario leen de aquí.
 * El teléfono de España, el correo y los perfiles sociales los facilitó el cliente el
 * 25/11/2026. El teléfono de Argentina y el dominio siguen pendientes (B-01, B-02).
 */

export interface PendingContactField {
  label: string;
  debtId: string;
}

export interface ContactChannel {
  label: string;
  value: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const CONTACT = {
  spainPhone: {
    label: 'Teléfono España',
    value: '+34 698 900 559',
    href: 'tel:+34698900559',
  } satisfies ContactChannel,
  argentinaPhone: { label: 'Teléfono Argentina', debtId: 'B-01' } satisfies PendingContactField,
  email: {
    label: 'Correo',
    value: 'optimvs.cp@gmail.com',
    href: 'mailto:optimvs.cp@gmail.com',
  } satisfies ContactChannel,
  domain: { label: 'Dominio', debtId: 'B-02' } satisfies PendingContactField,
  socials: {
    label: 'Redes',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/optimvs.cp/' },
      {
        label: 'YouTube',
        href: 'https://www.youtube.com/channel/UC-MqTbqO5QGrQK3YWyt-1tQ',
      },
    ] satisfies readonly SocialLink[],
  },
  registry: { label: 'Datos registrales', debtId: 'B-05' } satisfies PendingContactField,
  confidential: 'Consultoría confidencial · Atención directa',
  sources: [
    'ACLED',
    'Global Guardian',
    'Crisis24',
    'NASA',
    'Think Tanks',
    'Merval',
    'Clave Bursátil',
    'Convenio de La Haya',
    'CNMV',
    'CNV',
    'INDEC',
    'Banco de España',
    'BCE',
    'BCRA',
    'AEAT',
    'ARCA',
  ],
} as const;
