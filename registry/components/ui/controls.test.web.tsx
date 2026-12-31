import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FileUploader } from '@/components/ui/file-uploader';
import type { FileUploaderProps } from '@/components/ui/file-uploader';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

test('FileUploader emits arrays for browser selections and deletions', async () => {
  const first = new File(['first'], 'first.pdf');
  const second = new File(['second'], 'second.pdf');
  const onChange = jest.fn<FileUploaderProps['onChange']>();
  const user = userEvent.setup();
  const { rerender } = render(
    <FileUploader
      files={[]}
      hideOnSelectFiles
      multiple
      onChange={onChange}
    />,
  );

  expect(
    screen.getByRole('button', { name: 'Click to upload files' }),
  ).toBeTruthy();

  // The browser picker is a hidden file input behind the labelled button.
  const input = screen.getByLabelText<HTMLInputElement>(
    'Click to upload files',
    { selector: 'input' },
  );

  await user.upload(input, [first, second]);

  expect(onChange).toHaveBeenLastCalledWith([first, second]);
  expect(input.value).toBe('');

  rerender(
    <FileUploader
      files={[first, second]}
      hideOnSelectFiles
      multiple
      onChange={onChange}
    />,
  );

  expect(
    screen.queryByRole('button', { name: 'Click to upload files' }),
  ).toBeNull();
  expect(screen.getByText('first.pdf')).toBeTruthy();
  expect(screen.getByText('second.pdf')).toBeTruthy();

  expect(
    screen.getByRole('button', { name: 'Remove second.pdf' }),
  ).toBeTruthy();

  await user.click(screen.getByRole('button', { name: 'Remove first.pdf' }));

  expect(onChange).toHaveBeenLastCalledWith([second]);
});
