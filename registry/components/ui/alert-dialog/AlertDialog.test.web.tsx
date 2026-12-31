import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import type { AlertDialogProps } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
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

function ArchiveDialog({
  onClose,
  isKeyboardDismissable,
}: Pick<AlertDialogProps, 'onClose' | 'isKeyboardDismissable'>) {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);

    onClose();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Archivar</Button>
      <AlertDialog
        isOpen={isOpen}
        isKeyboardDismissable={isKeyboardDismissable}
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">Confirmar operacion</Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>Revisa la informacion.</Text>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button onPress={close}>Cancelar</Button>
          <AlertDialog.Close accessibilityLabel="Cerrar dialogo" />
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}

test('opening shows a modal dialog with its sections', async () => {
  const user = userEvent.setup();

  render(<ArchiveDialog onClose={() => {}} />, { wrapper: OverlayProvider });

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(screen.getByRole('button', { name: 'Archivar' }));

  const dialog = await screen.findByRole('dialog');

  expect(dialog.getAttribute('aria-modal')).toBe('true');
  expect(
    screen.getByRole('heading', { name: 'Confirmar operacion' }),
  ).toBeTruthy();
  expect(screen.getByText('Revisa la informacion.')).toBeTruthy();
});

test('escape closes the alert dialog and reports onClose', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<ArchiveDialog onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Archivar' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

test('escape is ignored when the dialog is not keyboard dismissable', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <ArchiveDialog
      onClose={onClose}
      isKeyboardDismissable={false}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.click(screen.getByRole('button', { name: 'Archivar' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onClose).not.toHaveBeenCalled();
  expect(screen.getByRole('dialog')).toBeTruthy();
});

test('AlertDialog.Close closes the dialog and it can be reopened', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<ArchiveDialog onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Archivar' }));
  await user.click(
    await screen.findByRole('button', { name: 'Cerrar dialogo' }),
  );

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  await user.click(screen.getByRole('button', { name: 'Archivar' }));

  expect(await screen.findByRole('dialog')).toBeTruthy();
});
