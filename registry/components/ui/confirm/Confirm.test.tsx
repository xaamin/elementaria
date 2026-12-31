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
import { Confirm } from '@/components/ui/confirm';
import { Text } from '@/components/ui/text';

function DeleteRecord({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const confirm = () => {
    setIsOpen(false);

    onConfirm();
  };

  const cancel = () => {
    setIsOpen(false);

    onCancel();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Eliminar</Button>
      <Confirm
        isOpen={isOpen}
        title="Eliminar registro"
        description="Esta accion no se puede deshacer."
        confirmText="Si, eliminar"
        onConfirm={confirm}
        onCancel={cancel}
      />
    </>
  );
}

test('a closed confirm renders nothing', async () => {
  await render(
    <Confirm
      title="Eliminar registro"
      onConfirm={() => {}}
      onCancel={() => {}}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Eliminar registro')).not.toBeOnTheScreen();
});

test('an open confirm shows title, description, children and default actions', async () => {
  await render(
    <Confirm
      isOpen
      title="Eliminar registro"
      description="Esta accion no se puede deshacer."
      onConfirm={() => {}}
      onCancel={() => {}}
    >
      <Text>Folio 15</Text>
    </Confirm>,
    { wrapper: OverlayProvider },
  );

  expect(
    screen.getByRole('header', { name: 'Eliminar registro' }),
  ).toBeOnTheScreen();
  expect(
    screen.getByText('Esta accion no se puede deshacer.'),
  ).toBeOnTheScreen();
  expect(screen.getByText('Folio 15')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Cancel' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Confirm' })).toBeOnTheScreen();
});

test('custom action texts replace the defaults', async () => {
  await render(
    <Confirm
      isOpen
      title="Eliminar registro"
      cancelText="No"
      confirmText="Si"
      onConfirm={() => {}}
      onCancel={() => {}}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByRole('button', { name: 'No' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Si' })).toBeOnTheScreen();
  expect(
    screen.queryByRole('button', { name: 'Cancel' }),
  ).not.toBeOnTheScreen();
  expect(
    screen.queryByRole('button', { name: 'Confirm' }),
  ).not.toBeOnTheScreen();
});

test('confirm does not close by itself when its action is pressed', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <Confirm
      isOpen
      title="Eliminar registro"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Confirm' }));

  expect(onConfirm).toHaveBeenCalledTimes(1);
  expect(onCancel).not.toHaveBeenCalled();
  expect(
    screen.getByRole('header', { name: 'Eliminar registro' }),
  ).toBeOnTheScreen();
});

test('confirming reports onConfirm and the consumer closes the dialog', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <DeleteRecord
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.press(screen.getByRole('button', { name: 'Eliminar' }));
  await user.press(await screen.findByRole('button', { name: 'Si, eliminar' }));

  expect(onConfirm).toHaveBeenCalledTimes(1);
  expect(onCancel).not.toHaveBeenCalled();

  await waitFor(() => {
    expect(
      screen.queryByText('Esta accion no se puede deshacer.'),
    ).not.toBeOnTheScreen();
  });
});

test('cancelling reports onCancel and the confirm can be reopened', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <DeleteRecord
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.press(screen.getByRole('button', { name: 'Eliminar' }));
  await user.press(await screen.findByRole('button', { name: 'Cancel' }));

  expect(onCancel).toHaveBeenCalledTimes(1);
  expect(onConfirm).not.toHaveBeenCalled();

  await waitFor(() => {
    expect(
      screen.queryByText('Esta accion no se puede deshacer.'),
    ).not.toBeOnTheScreen();
  });

  await user.press(screen.getByRole('button', { name: 'Eliminar' }));

  expect(
    await screen.findByText('Esta accion no se puede deshacer.'),
  ).toBeOnTheScreen();
});
