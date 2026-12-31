import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

function ArchiveDialog({ onClose }: { onClose: () => void }) {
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
          <AlertDialog.Close accessibilityLabel="Cerrar dialogo">
            <Text>X</Text>
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}

test('a closed alert dialog renders nothing', async () => {
  await render(
    <AlertDialog
      isOpen={false}
      onClose={() => {}}
    >
      <AlertDialog.Body>
        <Text>Revisa la informacion.</Text>
      </AlertDialog.Body>
    </AlertDialog>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Revisa la informacion.')).not.toBeOnTheScreen();
});

test('an open alert dialog shows its header, body and footer', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ArchiveDialog onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Archivar' }));

  expect(
    await screen.findByRole('header', { name: 'Confirmar operacion' }),
  ).toBeOnTheScreen();
  expect(screen.getByText('Revisa la informacion.')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Cancelar' })).toBeOnTheScreen();
  expect(onClose).not.toHaveBeenCalled();
});

test('the footer action closes the dialog through the consumer', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ArchiveDialog onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Archivar' }));
  await user.press(await screen.findByRole('button', { name: 'Cancelar' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByText('Revisa la informacion.')).not.toBeOnTheScreen();
  });
});

test('AlertDialog.Close requests onClose and the dialog can be reopened', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ArchiveDialog onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Archivar' }));
  await user.press(
    await screen.findByRole('button', { name: 'Cerrar dialogo' }),
  );

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByText('Revisa la informacion.')).not.toBeOnTheScreen();
  });

  await user.press(screen.getByRole('button', { name: 'Archivar' }));

  expect(await screen.findByText('Revisa la informacion.')).toBeOnTheScreen();
});

test('AlertDialog.Close requests onClose without closing a controlled dialog', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <AlertDialog
      isOpen
      onClose={onClose}
    >
      <AlertDialog.Body>
        <Text>Revisa la informacion.</Text>
      </AlertDialog.Body>
      <AlertDialog.Close accessibilityLabel="Cerrar dialogo" />
    </AlertDialog>,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Cerrar dialogo' }));

  expect(onClose).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Revisa la informacion.')).toBeOnTheScreen();
});
