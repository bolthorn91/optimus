import { describe, expect, it } from 'vitest';

import { organizationSchema } from '@/lib/organization';

const SITE = 'https://example.test';

describe('datos estructurados Organization', () => {
  it('DET-14 · Organization publica teléfono, correo y perfiles sociales', () => {
    const schema = organizationSchema(SITE);
    expect(schema['@type']).toBe('Organization');
    expect(schema.name).toBe('OPTIMVS Capital Protegido');
    expect(schema.url).toBe('https://example.test/');
    expect(schema.logo).toBe('https://example.test/brand/optimvs-capital-protegido-logo.png');
    expect(schema.alternateName).toBe('Optimus Capital Protegido');
    expect(schema.telephone).toBe('+34698900559');
    expect(schema.email).toBe('optimvs.cp@gmail.com');
    expect(schema.sameAs).toEqual([
      'https://www.instagram.com/optimvs.cp/',
      'https://www.youtube.com/channel/UC-MqTbqO5QGrQK3YWyt-1tQ',
    ]);
    expect(schema.location).toEqual([
      { '@type': 'Place', name: 'España' },
      { '@type': 'Place', name: 'Argentina' },
    ]);
    const serialized = JSON.stringify(schema);
    expect(serialized).toContain('telephone');
    expect(serialized).toContain('sameAs');
  });
});
