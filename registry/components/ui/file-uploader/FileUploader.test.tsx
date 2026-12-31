import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import type {
  FileListUploaderProps,
  FileUploaderProps,
} from '@/components/ui/file-uploader';
import { FileUploader } from '@/components/ui/file-uploader';
import { Text } from '@/components/ui/text';

import { FileListUploader } from './FileListUploader';

const first = new File(['first'], 'contrato.pdf');
const second = new File(['x'.repeat(2048)], 'sello.cer');

test('the file list shows name, extension and size for each file', async () => {
  await render(
    <FileListUploader
      files={[first, second]}
      onDelete={jest.fn()}
    />,
  );

  expect(screen.getByText('contrato.pdf')).toBeOnTheScreen();
  expect(screen.getByText('PDF')).toBeOnTheScreen();
  expect(screen.getByText('5 Bytes')).toBeOnTheScreen();
  expect(screen.getByText('sello.cer')).toBeOnTheScreen();
  expect(screen.getByText('CER')).toBeOnTheScreen();
  expect(screen.getByText('2 KB')).toBeOnTheScreen();
});

test('deleting a file reports its index and the file', async () => {
  const onDelete = jest.fn<FileListUploaderProps['onDelete']>();
  const user = userEvent.setup();

  await render(
    <FileListUploader
      files={[first, second]}
      onDelete={onDelete}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Remove sello.cer' }));

  expect(onDelete).toHaveBeenCalledWith(1, second);
});

test('read-only lists hide delete and render custom attributes and actions', async () => {
  const user = userEvent.setup();
  const onAction = jest.fn();

  await render(
    <FileListUploader
      files={[first]}
      allowDelete={false}
      onDelete={jest.fn()}
      onRenderAttributes={(file) => <Text>{`Tipo de ${file.name}`}</Text>}
      onRenderActions={(file, index) => (
        <Text
          role="button"
          onPress={() => onAction(file, index)}
        >
          Descargar
        </Text>
      )}
    />,
  );

  expect(
    screen.queryByRole('button', { name: 'Remove contrato.pdf' }),
  ).not.toBeOnTheScreen();
  expect(screen.getByText('Tipo de contrato.pdf')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Descargar' }));

  expect(onAction).toHaveBeenCalledWith(first, 0);
});

test('without onDelete the uploader emits the remaining files', async () => {
  const onChange = jest.fn<FileUploaderProps['onChange']>();
  const user = userEvent.setup();

  await render(
    <FileUploader
      files={[first, second]}
      onChange={onChange}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Remove contrato.pdf' }));

  expect(onChange).toHaveBeenCalledWith([second]);
});

test('with onDelete the uploader delegates deletion to the consumer', async () => {
  const onChange = jest.fn<FileUploaderProps['onChange']>();
  const onDelete = jest.fn<NonNullable<FileUploaderProps['onDelete']>>();
  const user = userEvent.setup();

  await render(
    <FileUploader
      files={[first, second]}
      onChange={onChange}
      onDelete={onDelete}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Remove sello.cer' }));

  expect(onDelete).toHaveBeenCalledWith(1, second);
  expect(onChange).not.toHaveBeenCalled();
});

// Documented discrepancy: with the default hideOnSelectFiles={false} the
// selection zone is not rendered, and showSelectedFilesList={false} leaves
// nothing to interact with.
test('the default uploader renders no selection zone', async () => {
  await render(
    <FileUploader
      files={[]}
      showSelectedFilesList={false}
      onChange={jest.fn()}
    />,
  );

  expect(
    screen.queryByRole('button', { name: 'Click to upload files' }),
  ).not.toBeOnTheScreen();
  expect(screen.queryByText('Click to upload files')).not.toBeOnTheScreen();
});
