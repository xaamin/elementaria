import { afterEach, expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { getDocumentAsync } from 'expo-document-picker';

import { Base64FileInput } from '@/components/ui/base64-file-input';
import type { Base64FileInputProps } from '@/components/ui/base64-file-input';

// The document picker and file system are the external native boundaries.
jest.mock('expo-document-picker', () => ({ getDocumentAsync: jest.fn() }));
jest.mock('expo-file-system', () => ({
  File: class {
    mockUri: string;

    constructor(mockUri: string) {
      this.mockUri = mockUri;
    }

    async base64() {
      return `contenido de ${this.mockUri}`;
    }
  },
}));

const picker = jest.mocked(getDocumentAsync);

afterEach(() => {
  picker.mockReset();
});

test('selecting a certificate clears the previous value and emits its Base64 content', async () => {
  const onChange = jest.fn<Base64FileInputProps['onChange']>();
  const user = userEvent.setup();

  picker.mockResolvedValue({
    canceled: false,
    assets: [
      {
        name: 'emisor.cer',
        uri: 'file:emisor',
        size: 12,
        mimeType: 'application/x-x509-ca-cert',
        lastModified: 0,
      },
    ],
  });

  await render(
    <Base64FileInput
      name="certificado"
      accept=".cer"
      label="Certificado"
      value={{ filename: 'anterior.cer' }}
      onChange={onChange}
    />,
  );

  expect(screen.getByText('anterior.cer')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Certificado' }));
  await waitFor(() => expect(onChange).toHaveBeenCalledTimes(2));

  expect(onChange).toHaveBeenNthCalledWith(1, null);
  expect(onChange).toHaveBeenNthCalledWith(2, {
    name: 'certificado',
    filename: 'emisor.cer',
    value: {
      size: 12,
      type: 'application/x-x509-ca-cert',
      name: 'emisor.cer',
      content: 'contenido de file:emisor',
    },
  });
});

test('rejected formats are reported without emitting a file', async () => {
  const onChange = jest.fn<Base64FileInputProps['onChange']>();
  const onError = jest.fn<NonNullable<Base64FileInputProps['onError']>>();
  const user = userEvent.setup();

  picker.mockResolvedValue({
    canceled: false,
    assets: [{ name: 'emisor.pdf', uri: 'file:emisor', lastModified: 0 }],
  });

  await render(
    <Base64FileInput
      multiple
      accept=".cer"
      label="Certificado"
      onChange={onChange}
      onError={onError}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Certificado' }));

  expect(
    await screen.findByText(
      "We don't accept the format of emisor.pdf. Choose another file.",
    ),
  ).toBeOnTheScreen();
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith([]);
  expect(onError).toHaveBeenCalledTimes(1);
});

// The documented clear action ("limpiar envia null o []") removes the
// selected file without opening the picker again.
test.each([
  { multiple: false, expected: null },
  { multiple: true, expected: [] },
])(
  'clear notifies the consumer with $expected when multiple is $multiple',
  async ({ multiple, expected }) => {
    const onChange = jest.fn<Base64FileInputProps['onChange']>();
    const user = userEvent.setup();

    await render(
      <Base64FileInput
        multiple={multiple}
        value={{ filename: 'selected.cer' }}
        onChange={onChange}
      />,
    );

    await user.press(
      screen.getByRole('button', { name: 'Remove selected.cer' }),
    );

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(expected);
    expect(picker).not.toHaveBeenCalled();
  },
);
