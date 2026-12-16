import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { InvestmentSection } from '@/components/InvestmentSection';
import { INVESTMENTS_BY_SLUG } from '@/content/investments';

describe('ficha de inversión', () => {
  it('publica las cifras confirmadas y deja los pendientes sin inventar', () => {
    const investment = INVESTMENTS_BY_SLUG.anelo;
    if (!investment) throw new Error('Falta la inversión de Añelo');
    const { container } = render(<InvestmentSection investment={investment} />);
    expect(container.textContent).toContain('1.125.000');
    expect(container.textContent).toContain('115.000');
    expect(container.textContent).toContain('160.000');
    expect(container.textContent).toMatch(/10\s%/);
    expect(container.textContent).toMatch(/12\s%/);
    expect(container.textContent).toMatch(/50\s*m²/);
    expect(container.textContent).toContain('Dato pendiente');
    expect(container.textContent).toContain('no está garantizada');
  });
});
