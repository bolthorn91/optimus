import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { Layout } from '@/app/Layout';
import { milestoneMarks, SECTIONS, sectionAt } from '@/app/sections';
import { Milestone } from '@/components/Milestone';
import { PENDING_LABEL } from '@/components/PendingValue';
import { CONTACT } from '@/content/contact';
import { PROJECTS_PUBLISHED } from '@/content/projects';
import { ScrollTrigger } from '@/motion/gsapSetup';
import { HERO } from '@/scenes/00-hero/content';
import { ACT1 } from '@/scenes/01-escenario-europeo/content';
import { ACT2 } from '@/scenes/02-seguridad-global/content';
import { ACT3 } from '@/scenes/03-asimetria-territorial/content';
import { ACT4 } from '@/scenes/04-marco-legal/content';
import { ACT5 } from '@/scenes/05-activos-simulador/content';
import { ACT67 } from '@/scenes/06-firma/content';
import { CONTACT_SCENE } from '@/scenes/07-contacto/content';
import { expectNoBlockingAxeViolations } from '@/test/axe';

function Bomb(): ReactNode {
  throw new Error('escena rota');
}

describe('shell', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
    for (const trigger of ScrollTrigger.getAll()) trigger.kill();
  });

  // FND-13
  it('FND-13 · el enlace Saltar al contenido es el primer elemento enfocable', () => {
    const { container } = render(<App />);
    const focusable = container.querySelectorAll('a[href], button, input, select, textarea');
    const first = focusable[0];
    expect(first).toBeInstanceOf(HTMLAnchorElement);
    expect(first).toHaveTextContent('Saltar al contenido');
    expect(first).toHaveAttribute('href', '#contenido');
  });

  // FND-11
  it('FND-11 · el footer publica el teléfono de España y el correo, y mantiene Argentina pendiente', () => {
    const { container } = render(<App />);
    const footer = container.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(footer).toHaveTextContent(CONTACT.spainPhone.value);
    expect(footer).toHaveTextContent(CONTACT.email.value);
    expect(footer).toHaveTextContent(CONTACT.argentinaPhone.label);
    expect(footer).toHaveTextContent(PENDING_LABEL);
    expect(footer?.querySelector(`a[href="${CONTACT.spainPhone.href}"]`)).not.toBeNull();
    expect(footer?.querySelector(`a[href="${CONTACT.email.href}"]`)).not.toBeNull();
    expect(container.textContent).not.toMatch(/\+54\s*\d/);
    expect(container.textContent).not.toContain('optimvs.cp.com');
  });

  it('FRM-22 · el footer muestra las dieciséis fuentes con Think Tanks corregido', () => {
    const { container } = render(<App />);
    const sources = container.querySelector('[data-sources]');
    expect(sources).not.toBeNull();
    expect(CONTACT.sources).toHaveLength(16);
    expect(CONTACT.sources).toContain('Think Tanks');
    expect(CONTACT.sources).not.toContain('Think Thanks');
    for (const source of CONTACT.sources) {
      expect(sources).toHaveTextContent(source);
    }
    expect(container.textContent).not.toContain('Think Thanks');
  });

  it('FRM-23 · el footer publica Instagram y YouTube con destino', () => {
    const { container } = render(<App />);
    const footer = container.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(footer).toHaveTextContent(CONTACT.socials.label);
    expect(footer?.querySelectorAll('[data-social]')).toHaveLength(CONTACT.socials.links.length);
    for (const link of CONTACT.socials.links) {
      expect(footer?.querySelector(`a[data-social][href="${link.href}"]`)).not.toBeNull();
      expect(screen.getByRole('link', { name: link.label })).toHaveAttribute('href', link.href);
    }
    expect(
      footer?.querySelectorAll('a[href*="tiktok"], a[href*="facebook"], a[href*="linkedin"]'),
    ).toHaveLength(0);
  });

  it('muestra el CTA canónico y la navegación principal', () => {
    render(<App />);
    expect(screen.getAllByText('Reservar sesión privada').length).toBeGreaterThan(0);
    if (PROJECTS_PUBLISHED) {
      expect(screen.getAllByText('Proyectos').length).toBeGreaterThan(0);
    } else {
      expect(screen.queryByRole('link', { name: 'Proyectos' })).toBeNull();
    }
    expect(screen.getAllByText('Estrategia').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Nosotros').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Calculadora').length).toBeGreaterThan(0);
  });

  it('el miliario marca los actos alcanzados según el progreso', () => {
    const { container, rerender } = render(<Milestone marks={milestoneMarks(sectionAt(0))} />);
    expect(container.querySelectorAll('[data-reached="true"]')).toHaveLength(0);
    rerender(<Milestone marks={milestoneMarks(sectionAt(1))} />);
    expect(container.querySelectorAll('[data-reached="true"]').length).toBe(7);
    const mid = sectionAt(0.5);
    rerender(<Milestone marks={milestoneMarks(mid)} />);
    expect(container.querySelectorAll('[data-reached="true"]')).toHaveLength(
      milestoneMarks(mid).filter((mark) => mark.reached).length,
    );
  });

  it('el miliario de la home nace plegado y abre el índice con títulos', () => {
    const marks = milestoneMarks(sectionAt(0.5));
    render(<Milestone collapsible marks={marks} />);
    const toggle = screen.getByRole('button', { name: /Abrir capítulos/ });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Capítulos' })).toBeNull();
    fireEvent.click(toggle);
    const panel = screen.getByRole('navigation', { name: 'Capítulos' });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(panel).toHaveTextContent(marks[6]?.chapterTitle ?? '');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('navigation', { name: 'Capítulos' })).toBeNull();
  });

  it('un error de escena no tumba la navegación', () => {
    const { container } = render(
      <MemoryRouter>
        <Routes>
          <Route element={<Layout />} path="/">
            <Route element={<Bomb />} index />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(container.textContent).toContain('No hemos podido mostrar esta sección');
    expect(container.textContent).toContain('Saltar al contenido');
    expect(container.textContent).toContain('Reservar sesión privada');
  });

  it('en /design restaura el par marfil y no enciende el miliario', () => {
    window.history.pushState({}, '', '/design');
    const { container } = render(<App />);
    expect(screen.getByText('Muestrario del sistema de diseño')).toBeInTheDocument();
    expect(document.documentElement.style.getPropertyValue('--doc-surface')).toBe('var(--surface)');
    expect(document.documentElement.style.getPropertyValue('--doc-focus')).toBe('');
    expect(document.documentElement.style.getPropertyValue('--focus')).toBe('');
    expect(container.querySelector('[data-milestone]')).toBeNull();
    expect(container.querySelector('.site-header')).toHaveAttribute('data-past-hero', 'true');
  });

  it('en la home la navegación está visible y no hay miliario de actos', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.site-header')).toHaveAttribute('data-past-hero', 'true');
    expect(container.querySelector('[data-milestone]')).toBeNull();
    expect(document.documentElement.style.getPropertyValue('--doc-focus')).toBe(
      'var(--color-gold-high)',
    );
    expect(document.documentElement.style.getPropertyValue('--focus')).toBe('');
  });

  it('la home nueva conduce a proyectos y a la reserva', () => {
    render(<App />);
    if (PROJECTS_PUBLISHED) {
      expect(screen.getByRole('heading', { name: 'Proyectos' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Ver todos los proyectos' })).toHaveAttribute(
        'href',
        '/proyectos',
      );
    } else {
      expect(screen.queryByRole('heading', { name: 'Proyectos' })).toBeNull();
      expect(screen.queryByRole('link', { name: 'Ver todos los proyectos' })).toBeNull();
    }
    expect(screen.getAllByRole('link', { name: 'Reservar sesión privada' }).length).toBeGreaterThan(
      0,
    );
  });

  it('no tiene violaciones de accesibilidad bloqueantes en el shell', async () => {
    const { container } = render(<App />);
    await expectNoBlockingAxeViolations(container);
  }, 30_000);

  it('cada sección del recorrido completo sigue montada, sin marcador de bootstrap', () => {
    window.history.pushState({}, '', '/recorrido');
    render(<App />);
    expect(screen.queryByText(/Marcador de acto/)).not.toBeInTheDocument();
    for (const section of SECTIONS) {
      if (section.hostedBy) continue;
      expect(document.getElementById(section.id), section.id).not.toBeNull();
    }
  });

  // CMP-10 · FRM-24
  it('CMP-10 · FRM-24 · el recorrido completo conserva los actos y el contacto', () => {
    window.history.pushState({}, '', '/recorrido');
    const { container, unmount } = render(<App />);
    expect(screen.getByText(HERO.claim)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT1.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT2.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT3.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT4.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT5.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: new RegExp(ACT67.title, 'i') })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: CONTACT_SCENE.title })).toBeInTheDocument();
    expect(container.querySelector('#contacto')).not.toBeNull();
    const seals = container.querySelectorAll('[data-act-seal]');
    expect(seals.length).toBeGreaterThanOrEqual(4);
    expect([...seals].some((seal) => seal.textContent.includes('IV'))).toBe(true);
    unmount();
    expect(ScrollTrigger.getAll()).toEqual([]);
  });
});
