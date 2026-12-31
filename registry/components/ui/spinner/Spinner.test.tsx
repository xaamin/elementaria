import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Spinner } from '@/components/ui/spinner';

test('the spinner is named "loading" by default', async () => {
  await render(<Spinner size="large" />);

  expect(screen.getByLabelText('loading')).toBeOnTheScreen();
});

test('the accessible name can be customised', async () => {
  await render(<Spinner aria-label="Cargando facturas" />);

  expect(screen.getByLabelText('Cargando facturas')).toBeOnTheScreen();
  expect(screen.queryByLabelText('loading')).not.toBeOnTheScreen();
});
