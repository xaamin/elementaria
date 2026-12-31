import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import type { ModalProps } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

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

function RecordModal({
  onClose,
  ...props
}: Omit<ModalProps, 'onClose' | 'isOpen' | 'children'> & {
  onClose: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);

    onClose();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Ver detalle</Button>
      <Modal
        {...props}
        isOpen={isOpen}
        closable
        onClose={close}
      >
        <Modal.Header>Detalle</Modal.Header>
        <Modal.Body>
          <Text>Contenido del registro</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button onPress={close}>Listo</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

test('opening the modal shows a modal dialog with its sections', async () => {
  const user = userEvent.setup();

  render(<RecordModal onClose={() => {}} />, { wrapper: OverlayProvider });

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));

  const dialog = await screen.findByRole('dialog');

  expect(dialog.getAttribute('aria-modal')).toBe('true');
  expect(screen.getByRole('heading', { name: 'Detalle' })).toBeTruthy();
  expect(screen.getByText('Contenido del registro')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Listo' })).toBeTruthy();
});

test('escape closes the modal and reports onClose', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<RecordModal onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

test('the closable header button closes the modal and it can be reopened', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<RecordModal onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));
  await screen.findByRole('dialog');

  await user.click(screen.getByRole('button', { name: 'Close' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));

  expect(await screen.findByText('Contenido del registro')).toBeTruthy();
});

test('the footer action closes the modal through the consumer', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<RecordModal onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));
  await user.click(await screen.findByRole('button', { name: 'Listo' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

test('escape keeps the modal open when keyboard dismissal is disabled', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <RecordModal
      isKeyboardDismissable={false}
      onClose={onClose}
    />,
    { wrapper: OverlayProvider },
  );

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onClose).not.toHaveBeenCalled();
  expect(screen.getByRole('dialog')).toBeTruthy();
});

test('the class name is applied to the modal content', async () => {
  const user = userEvent.setup();

  render(
    <RecordModal
      className="max-w-[900px]"
      onClose={() => {}}
    />,
    { wrapper: OverlayProvider },
  );

  await user.click(screen.getByRole('button', { name: 'Ver detalle' }));

  expect((await screen.findByRole('dialog')).className).toContain(
    'max-w-[900px]',
  );
});
