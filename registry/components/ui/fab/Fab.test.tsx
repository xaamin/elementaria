import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';
import { DownloadIcon } from 'lucide-react-native';

import { Fab } from '@/components/ui/fab';

test('is a named button that runs its action', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      onPress={onPress}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Exports' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('shows its count and hides it with zero', async () => {
  const { rerender } = await render(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      badge={2}
    />,
  );

  expect(screen.getByText('2')).toBeOnTheScreen();

  await rerender(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      badge={0}
    />,
  );

  expect(screen.queryByText('0')).toBeNull();
});

test('announces its progress and that it is busy', async () => {
  await render(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      progress={42.4}
    />,
  );

  const button = screen.getByRole('button', { name: 'Exports' });

  expect(button).toHaveAccessibilityValue({ min: 0, max: 100, now: 42 });
  expect(button).toBeBusy();
});

test('is busy without a percentage while it spins', async () => {
  await render(
    <Fab
      accessibilityLabel="Exports"
      icon={DownloadIcon}
      progress={null}
    />,
  );

  expect(screen.getByRole('button', { name: 'Exports' })).toBeBusy();
});
