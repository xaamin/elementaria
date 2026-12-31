import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DownloadIcon } from 'lucide-react-native';

import { Fab } from '@/components/ui/fab';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

test('shows its label while the pointer is over it and runs its action', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  render(
    <Fab
      accessibilityLabel="Exports: 2 in progress"
      label="2 in progress"
      icon={DownloadIcon}
      badge={2}
      onPress={onPress}
    />,
  );

  const button = screen.getByRole('button', { name: 'Exports: 2 in progress' });

  expect(screen.queryByText('2 in progress')).toBeNull();

  await user.hover(button);

  expect(screen.getByText('2 in progress')).toBeTruthy();

  await user.unhover(button);

  expect(screen.queryByText('2 in progress')).toBeNull();

  await user.click(button);

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('announces its progress', () => {
  render(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      progress={75}
    />,
  );

  const button = screen.getByRole('button', { name: 'Exports' });

  expect(button.getAttribute('aria-valuenow')).toBe('75');
  expect(button.getAttribute('aria-busy')).toBe('true');
});
