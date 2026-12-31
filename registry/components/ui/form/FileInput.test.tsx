import { afterEach, expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { getDocumentAsync } from 'expo-document-picker';
import type { DocumentPickerResult } from 'expo-document-picker';

import { Input } from '@/components/ui/form';
import type { FileInputProps } from '@/components/ui/form';

import type { FileInputAsset } from './FileInput';

// The document picker is the external native boundary of the control.
jest.mock('expo-document-picker', () => ({ getDocumentAsync: jest.fn() }));

const picker = jest.mocked(getDocumentAsync);

afterEach(() => {
  picker.mockReset();
});

test.each<Partial<FileInputProps>>([
  { disabled: true },
  { isDisabled: true },
  { isReadOnly: true },
])('blocked controls cannot open the picker: %j', async (props) => {
  const user = userEvent.setup();

  picker.mockResolvedValue({ canceled: true, assets: null });

  await render(
    <Input
      type="file"
      {...props}
    />,
  );

  expect(screen.getByRole('button', { name: 'Choose a file' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));

  expect(picker).not.toHaveBeenCalled();
});

test('a string label names the picker instead of its placeholder', async () => {
  await render(
    <Input
      type="file"
      label="Logo"
      placeholder="Choose a file"
    />,
  );

  expect(screen.getByRole('button', { name: 'Logo' })).toBeEnabled();
  expect(screen.queryByRole('button', { name: 'Choose a file' })).toBeNull();
  expect(screen.getByText('Choose a file')).toBeOnTheScreen();
});

test('validates native extensions, displays failures and supports multiple selection on retry', async () => {
  const user = userEvent.setup();
  const assets: FileInputAsset[] = [
    { name: 'ONE.XML', uri: 'file:one', lastModified: 0 },
    { name: 'two.xml', uri: 'file:two', lastModified: 0 },
  ];
  const onChange = jest.fn<NonNullable<FileInputProps['onChange']>>();
  const onError = jest.fn<NonNullable<FileInputProps['onError']>>();

  picker
    .mockResolvedValueOnce({
      canceled: false,
      assets: [{ name: 'bad.pdf', uri: 'file:bad', lastModified: 0 }],
    })
    .mockRejectedValueOnce(new Error('Picker unavailable'))
    .mockResolvedValueOnce({ canceled: false, assets });

  await render(
    <Input
      type="file"
      accept=".xml"
      multiple
      onChange={onChange}
      onError={onError}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));

  expect(await screen.findByText(/bad\.pdf/)).toBeOnTheScreen();
  expect(onChange).not.toHaveBeenCalled();

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));

  expect(await screen.findByText('Picker unavailable')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));
  await waitFor(() => expect(onChange).toHaveBeenCalledWith(assets));

  expect(screen.getByText('ONE.XML, two.xml')).toBeOnTheScreen();
  expect(screen.queryByText('Picker unavailable')).toBeNull();
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onError).toHaveBeenCalledTimes(2);
  expect(picker).toHaveBeenNthCalledWith(1, {
    type: '*/*',
    multiple: true,
    copyToCacheDirectory: true,
    base64: false,
  });
});

test('a long selection shows its first names and counts the rest', async () => {
  const user = userEvent.setup();
  const assets: FileInputAsset[] = Array.from({ length: 14 }, (_, index) => ({
    name: `${index + 1}.xml`,
    uri: `file:${index + 1}`,
    lastModified: 0,
  }));

  picker.mockResolvedValue({ canceled: false, assets });

  await render(
    <Input
      type="file"
      multiple
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));

  expect(
    await screen.findByText('1.xml, 2.xml, 3.xml and 11 more'),
  ).toBeOnTheScreen();
});

test('native MIME filters are passed to the picker', async () => {
  const user = userEvent.setup();
  const result: DocumentPickerResult = { canceled: true, assets: null };

  picker.mockResolvedValue(result);

  await render(
    <Input
      type="file"
      accept="application/pdf, image/*"
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Choose a file' }));

  await waitFor(() =>
    expect(picker).toHaveBeenCalledWith({
      type: ['application/pdf', 'image/*'],
      multiple: false,
      copyToCacheDirectory: true,
      base64: false,
    }),
  );
});
