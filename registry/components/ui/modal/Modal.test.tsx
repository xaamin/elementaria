import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

function RecordModal({ onClose }: { onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);

    onClose();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Ver detalle</Button>
      <Modal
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

test('a modal without isOpen renders nothing', async () => {
  await render(
    <Modal>
      <Modal.Header>Detalle</Modal.Header>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Detalle')).not.toBeOnTheScreen();
});

test('an open modal shows its header title, body and footer', async () => {
  await render(
    <Modal
      isOpen
      onClose={() => {}}
    >
      <Modal.Header>Detalle</Modal.Header>
      <Modal.Body>
        <Text>Contenido del registro</Text>
      </Modal.Body>
      <Modal.Footer>
        <Button>Aceptar</Button>
      </Modal.Footer>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByRole('header', { name: 'Detalle' })).toBeOnTheScreen();
  expect(screen.getByText('Contenido del registro')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Aceptar' })).toBeOnTheScreen();
});

test('Modal.Title renders a heading inside custom header content', async () => {
  await render(
    <Modal
      isOpen
      onClose={() => {}}
    >
      <Modal.Header>
        <Modal.Title>Resumen</Modal.Title>
        <Text>Subtitulo</Text>
      </Modal.Header>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByRole('header', { name: 'Resumen' })).toBeOnTheScreen();
  expect(screen.getByText('Subtitulo')).toBeOnTheScreen();
});

test('headers have no close button unless the modal is closable', async () => {
  await render(
    <Modal
      isOpen
      onClose={() => {}}
    >
      <Modal.Header>Detalle</Modal.Header>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByRole('button')).not.toBeOnTheScreen();
});

test('the closable header button closes the modal and reports onClose', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<RecordModal onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  expect(screen.queryByText('Contenido del registro')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Ver detalle' }));

  expect(await screen.findByText('Contenido del registro')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Close' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByText('Contenido del registro')).not.toBeOnTheScreen();
  });
});

test('a closed modal can be opened again from its footer action', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<RecordModal onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Ver detalle' }));
  await user.press(await screen.findByRole('button', { name: 'Listo' }));

  await waitFor(() => {
    expect(screen.queryByText('Contenido del registro')).not.toBeOnTheScreen();
  });

  await user.press(screen.getByRole('button', { name: 'Ver detalle' }));

  expect(await screen.findByText('Contenido del registro')).toBeOnTheScreen();
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('the modal follows isOpen when the parent closes it', async () => {
  await render(
    <Modal
      isOpen
      onClose={() => {}}
    >
      <Modal.Body>
        <Text>Contenido del registro</Text>
      </Modal.Body>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Contenido del registro')).toBeOnTheScreen();

  await screen.rerender(
    <Modal
      isOpen={false}
      onClose={() => {}}
    >
      <Modal.Body>
        <Text>Contenido del registro</Text>
      </Modal.Body>
    </Modal>,
  );

  await waitFor(() => {
    expect(screen.queryByText('Contenido del registro')).not.toBeOnTheScreen();
  });
});

test('the close button hides the modal even if the parent keeps isOpen', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <Modal
      isOpen
      closable
      onClose={onClose}
    >
      <Modal.Header>Detalle</Modal.Header>
    </Modal>,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Close' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByText('Detalle')).not.toBeOnTheScreen();
  });
});
