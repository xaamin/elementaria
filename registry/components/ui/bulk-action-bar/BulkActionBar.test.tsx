import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';
import { DownloadIcon, RefreshCwIcon } from 'lucide-react-native';

import { BulkActionBar } from '@/components/ui/bulk-action-bar';

test('stays hidden while nothing is selected', async () => {
  await render(
    <BulkActionBar
      count={0}
      actions={[{ icon: DownloadIcon, label: 'Download', onPress: jest.fn() }]}
      onClearSelection={jest.fn()}
    />,
  );

  expect(screen.queryByText(/selected/)).toBeNull();
  expect(screen.queryByRole('button', { name: 'Download' })).toBeNull();
});

test('shows the count and runs each action by its name', async () => {
  const onDownload = jest.fn();
  const onRefresh = jest.fn();
  const user = userEvent.setup();

  await render(
    <BulkActionBar
      count={3}
      actions={[
        { icon: RefreshCwIcon, label: 'Refresh', onPress: onRefresh },
        { icon: DownloadIcon, label: 'Download', onPress: onDownload },
      ]}
      onClearSelection={jest.fn()}
    />,
  );

  expect(screen.getByText('3 selected')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Download' }));

  expect(onDownload).toHaveBeenCalledTimes(1);
  expect(onRefresh).not.toHaveBeenCalled();
});

test('clears the selection with its own button', async () => {
  const onClearSelection = jest.fn();
  const user = userEvent.setup();

  await render(
    <BulkActionBar
      count={1}
      label="1 download selected"
      actions={[]}
      onClearSelection={onClearSelection}
    />,
  );

  expect(screen.getByText('1 download selected')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Clear selection' }));

  expect(onClearSelection).toHaveBeenCalledTimes(1);
});

test('a disabled or running action does not run', async () => {
  const onDownload = jest.fn();
  const onRefresh = jest.fn();
  const user = userEvent.setup();

  await render(
    <BulkActionBar
      count={2}
      variant="light"
      actions={[
        {
          icon: DownloadIcon,
          label: 'Download',
          onPress: onDownload,
          disabled: true,
        },
        {
          icon: RefreshCwIcon,
          label: 'Refresh',
          onPress: onRefresh,
          loading: true,
        },
      ]}
      onClearSelection={jest.fn()}
    />,
  );

  const download = screen.getByRole('button', { name: 'Download' });
  const refresh = screen.getByRole('button', { name: 'Refresh' });

  expect(download).toBeDisabled();
  expect(refresh).toBeBusy();

  await user.press(download);
  await user.press(refresh);

  expect(onDownload).not.toHaveBeenCalled();
  expect(onRefresh).not.toHaveBeenCalled();
});
