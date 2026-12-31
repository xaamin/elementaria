import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Loading } from '@/components/ui/loading';
import { Spinner } from '@/components/ui/spinner';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('the spinner is a progress bar named "loading" by default', () => {
  render(<Spinner size="large" />);

  expect(screen.getByRole('progressbar', { name: 'loading' })).toBeTruthy();
});

test('the spinner name can be customised', () => {
  render(<Spinner aria-label="Cargando facturas" />);

  expect(
    screen.getByRole('progressbar', { name: 'Cargando facturas' }),
  ).toBeTruthy();
});

test('relative loading shows the progress bar in place', () => {
  render(<Loading mode="relative" />);

  expect(screen.getByRole('progressbar', { name: 'loading' })).toBeTruthy();
});
