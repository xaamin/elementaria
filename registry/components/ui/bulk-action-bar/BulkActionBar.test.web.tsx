import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DownloadIcon } from 'lucide-react-native';

import { BulkActionBar } from '@/components/ui/bulk-action-bar';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);
// The package entry is ESM-only and Jest does not transform it; its CommonJS
// build keeps the real animation components.
jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

test('is a named toolbar whose icon actions show their label on hover', async () => {
  const onDownload = jest.fn();
  const onClearSelection = jest.fn();
  const user = userEvent.setup();

  render(
    <BulkActionBar
      count={2}
      actions={[{ icon: DownloadIcon, label: 'Download', onPress: onDownload }]}
      onClearSelection={onClearSelection}
    />,
    { wrapper: OverlayProvider },
  );

  const toolbar = screen.getByRole('toolbar', {
    name: 'Actions on the selection',
  });

  expect(within(toolbar).getByText('2 selected')).toBeTruthy();

  const download = within(toolbar).getByRole('button', { name: 'Download' });

  await user.hover(download);

  expect(
    await within(toolbar).findByRole('button', {
      name: 'Download',
      description: 'Download',
    }),
  ).toBeTruthy();

  await user.click(download);
  await user.click(
    within(toolbar).getByRole('button', { name: 'Clear selection' }),
  );

  expect(onDownload).toHaveBeenCalledTimes(1);
  expect(onClearSelection).toHaveBeenCalledTimes(1);
});

test('renders nothing without a selection', () => {
  render(
    <BulkActionBar
      count={0}
      actions={[{ icon: DownloadIcon, label: 'Download', onPress: jest.fn() }]}
      onClearSelection={jest.fn()}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByRole('toolbar')).toBeNull();
});
