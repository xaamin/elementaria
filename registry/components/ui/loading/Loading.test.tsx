import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Loading } from '@/components/ui/loading';

test('the default fixed mode shows a loading indicator in the overlay', async () => {
  await render(<Loading />, { wrapper: OverlayProvider });

  expect(screen.getByLabelText('loading')).toBeOnTheScreen();
});

test('the relative mode shows a loading indicator in place', async () => {
  await render(<Loading mode="relative" />);

  expect(screen.getByLabelText('loading')).toBeOnTheScreen();
});
