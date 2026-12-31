import { afterEach, expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getDocumentAsync } from 'expo-document-picker';

import { Input } from '@/components/ui/form';
import type { FileInputProps } from '@/components/ui/form';

import type { FileInputAsset } from './FileInput';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

// The document picker is the external browser/native boundary of the control.
jest.mock('expo-document-picker', () => ({ getDocumentAsync: jest.fn() }));

const picker = jest.mocked(getDocumentAsync);

afterEach(() => {
  picker.mockReset();
});

test('web selects assets with the raw accept filter and keeps them when cancelled', async () => {
  const user = userEvent.setup();
  const asset: FileInputAsset = {
    name: 'invoice.xml',
    uri: 'blob:invoice',
    lastModified: 0,
  };
  const onChange = jest.fn<NonNullable<FileInputProps['onChange']>>();

  picker
    .mockResolvedValueOnce({ canceled: false, assets: [asset] })
    .mockResolvedValueOnce({ canceled: true, assets: null });

  render(
    <Input
      type="file"
      accept=".xml"
      onChange={onChange}
    />,
  );

  await user.click(screen.getByRole('button', { name: 'Choose a file' }));

  expect(await screen.findByText('invoice.xml')).toBeTruthy();

  await user.click(screen.getByRole('button', { name: 'Choose a file' }));
  await waitFor(() => expect(picker).toHaveBeenCalledTimes(2));

  expect(screen.getByText('invoice.xml')).toBeTruthy();
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith([asset]);
  expect(picker).toHaveBeenNthCalledWith(1, {
    type: '.xml',
    multiple: false,
    copyToCacheDirectory: true,
    base64: false,
  });
});
