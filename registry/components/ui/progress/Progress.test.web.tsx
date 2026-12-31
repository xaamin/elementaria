import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Progress } from '@/components/ui/progress';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('the bar is a named progress bar with its value', () => {
  render(<Progress value={94}>Crédito del periodo</Progress>);

  const bar = screen.getByRole('progressbar', { name: 'Crédito del periodo' });

  expect(bar.getAttribute('aria-valuenow')).toBe('94');
  expect(screen.getByText('Crédito del periodo')).toBeTruthy();
});

test('the bar is not in the tab order', () => {
  render(
    <Progress
      value={40}
      aria-label="Carga"
    />,
  );

  expect(
    screen.getByRole('progressbar', { name: 'Carga' }).getAttribute('tabindex'),
  ).not.toBe('1');
});

test('the filled track is as wide as the value', () => {
  render(
    <Progress
      value={30}
      max={60}
      aria-label="Mitad"
    />,
  );

  const track = screen.getByRole('progressbar', { name: 'Mitad' })
    .firstElementChild as HTMLElement;

  expect(track.style.width).toBe('50%');
});
