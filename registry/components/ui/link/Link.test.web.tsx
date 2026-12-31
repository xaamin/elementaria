import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { ExternalLink, Link } from '@/components/ui/link';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('a text link points to its href or to alias', () => {
  render(
    <>
      <Link href="https://begrande.mx">Sitio</Link>
      <Link to="https://begrande.mx/ayuda">Ayuda</Link>
    </>,
  );

  expect(screen.getByRole('link', { name: 'Sitio' }).getAttribute('href')).toBe(
    'https://begrande.mx',
  );
  expect(screen.getByRole('link', { name: 'Ayuda' }).getAttribute('href')).toBe(
    'https://begrande.mx/ayuda',
  );
});

test('an external link opens its href in a new tab', () => {
  render(<ExternalLink href="https://sat.gob.mx">SAT</ExternalLink>);

  const link = screen.getByRole('link', { name: 'SAT' });

  expect(link.getAttribute('href')).toBe('https://sat.gob.mx');
  expect(link.getAttribute('target')).toBe('_blank');
});
