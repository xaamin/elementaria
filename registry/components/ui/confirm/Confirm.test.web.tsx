import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Confirm } from '@/components/ui/confirm';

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
        onConfirm={confirm}
        onCancel={cancel}
      />
    </>
  );
}

test('the confirm opens as a modal dialog with default actions', async () => {
  const user = userEvent.setup();

  render(
    <DeleteRecord
      onConfirm={() => {}}
      onCancel={() => {}}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(screen.getByRole('button', { name: 'Eliminar' }));

  expect(await screen.findByRole('dialog')).toBeTruthy();
  expect(
    screen.getByRole('heading', { name: 'Eliminar registro' }),
  ).toBeTruthy();
  expect(screen.getByText('Esta accion no se puede deshacer.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Cancel' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Confirm' })).toBeTruthy();
});

test('escape cancels the confirm', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <DeleteRecord
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.click(screen.getByRole('button', { name: 'Eliminar' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onCancel).toHaveBeenCalledTimes(1);
  expect(onConfirm).not.toHaveBeenCalled();

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

test('confirming reports onConfirm and the confirm can be reopened', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <DeleteRecord
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.click(screen.getByRole('button', { name: 'Eliminar' }));
  await user.click(await screen.findByRole('button', { name: 'Confirm' }));

  expect(onConfirm).toHaveBeenCalledTimes(1);
  expect(onCancel).not.toHaveBeenCalled();

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  await user.click(screen.getByRole('button', { name: 'Eliminar' }));

  expect(await screen.findByRole('dialog')).toBeTruthy();
});

test('cancelling reports onCancel', async () => {
  const onConfirm = jest.fn<() => void>();
  const onCancel = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <DeleteRecord
      onConfirm={onConfirm}
      onCancel={onCancel}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  await user.click(screen.getByRole('button', { name: 'Eliminar' }));
  await user.click(await screen.findByRole('button', { name: 'Cancel' }));

  expect(onCancel).toHaveBeenCalledTimes(1);
  expect(onConfirm).not.toHaveBeenCalled();

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
