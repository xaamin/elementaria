import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Progress } from '@/components/ui/progress';

test('the bar is a progress bar with its value as a percentage', async () => {
  await render(
    <Progress
      value={40}
      aria-label="Carga del archivo"
    />,
  );

  expect(
    screen.getByRole('progressbar', { name: 'Carga del archivo' }),
  ).toHaveAccessibilityValue({ min: 0, max: 100, now: 40 });
});

test('a text child is shown and names the bar', async () => {
  await render(<Progress value={94}>Crédito del periodo</Progress>);

  expect(screen.getByText('Crédito del periodo')).toBeOnTheScreen();
  expect(
    screen.getByRole('progressbar', { name: 'Crédito del periodo' }),
  ).toHaveAccessibilityValue({ now: 94 });
});

test('the value is relative to min and max and stays within them', async () => {
  await render(
    <>
      <Progress
        value={30}
        max={60}
        accessibilityLabel="Mitad"
      />
      <Progress
        value={150}
        aria-label="Rebasada"
      />
      <Progress
        value={-5}
        aria-label="Vacia"
      />
    </>,
  );

  expect(
    screen.getByRole('progressbar', { name: 'Mitad' }),
  ).toHaveAccessibilityValue({ now: 50 });
  expect(
    screen.getByRole('progressbar', { name: 'Rebasada' }),
  ).toHaveAccessibilityValue({ now: 100 });
  expect(
    screen.getByRole('progressbar', { name: 'Vacia' }),
  ).toHaveAccessibilityValue({ now: 0 });
});

test('a custom filled track keeps the bar and its value', async () => {
  await render(
    <Progress
      value={8}
      size="lg"
      aria-label="Respuestas por dia"
    >
      <Progress.FilledTrack className="bg-error-500" />
    </Progress>,
  );

  expect(
    screen.getByRole('progressbar', { name: 'Respuestas por dia' }),
  ).toHaveAccessibilityValue({ now: 8 });
});
