import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Stats } from '@/components/ui/stats';

test('shows every value with its label', async () => {
  await render(
    <Stats
      data={[
        { label: 'Emitidas', value: 120 },
        { label: 'Canceladas', value: '3' },
        { label: 'Total', value: '$1,160.00' },
      ]}
    />,
  );

  expect(screen.getByText('120')).toBeOnTheScreen();
  expect(screen.getByText('Emitidas')).toBeOnTheScreen();
  expect(screen.getByText('3')).toBeOnTheScreen();
  expect(screen.getByText('Canceladas')).toBeOnTheScreen();
  expect(screen.getByText('$1,160.00')).toBeOnTheScreen();
  expect(screen.getByText('Total')).toBeOnTheScreen();
});

test('an empty collection renders no stats', async () => {
  await render(<Stats data={[]} />);

  expect(screen.queryByText(/./)).not.toBeOnTheScreen();
});
