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
import { Drawer } from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

function ReceivingPanel({ onClose }: { onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);

    onClose();
  };

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Ver recepcion</Button>
      <Drawer
        isOpen={isOpen}
        anchor="right"
        size="md"
        onClose={close}
      >
        <Drawer.Header>
          <Heading size="md">Detalle</Heading>
          <Drawer.Close accessibilityLabel="Cerrar panel" />
        </Drawer.Header>
        <Drawer.Body>
          <Text>Informacion del registro</Text>
        </Drawer.Body>
        <Drawer.Footer>
          <Button onPress={close}>Cerrar</Button>
        </Drawer.Footer>
      </Drawer>
    </>
  );
}

test('a closed drawer renders nothing', async () => {
  await render(
    <Drawer
      isOpen={false}
      onClose={() => {}}
    >
      <Drawer.Body>
        <Text>Informacion del registro</Text>
      </Drawer.Body>
    </Drawer>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Informacion del registro')).not.toBeOnTheScreen();
});

test('an open drawer shows its header, body and footer', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ReceivingPanel onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Ver recepcion' }));

  expect(
    await screen.findByRole('header', { name: 'Detalle' }),
  ).toBeOnTheScreen();
  expect(screen.getByText('Informacion del registro')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Cerrar' })).toBeOnTheScreen();
  expect(onClose).not.toHaveBeenCalled();
});

test('Drawer.Close requests onClose and the drawer can be reopened', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ReceivingPanel onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Ver recepcion' }));
  await user.press(await screen.findByRole('button', { name: 'Cerrar panel' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(
      screen.queryByText('Informacion del registro'),
    ).not.toBeOnTheScreen();
  });

  await user.press(screen.getByRole('button', { name: 'Ver recepcion' }));

  expect(await screen.findByText('Informacion del registro')).toBeOnTheScreen();
});

test('the footer action closes the drawer through the consumer', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(<ReceivingPanel onClose={onClose} />, {
    wrapper: OverlayProvider,
  });

  await user.press(screen.getByRole('button', { name: 'Ver recepcion' }));
  await user.press(await screen.findByRole('button', { name: 'Cerrar' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(
      screen.queryByText('Informacion del registro'),
    ).not.toBeOnTheScreen();
  });
});

test.each(['left', 'right', 'top', 'bottom'] as const)(
  'a drawer anchored %s shows its content',
  async (anchor) => {
    await render(
      <Drawer
        isOpen
        anchor={anchor}
        onClose={() => {}}
      >
        <Drawer.Body>
          <Text>Informacion del registro</Text>
        </Drawer.Body>
      </Drawer>,
      { wrapper: OverlayProvider },
    );

    expect(screen.getByText('Informacion del registro')).toBeOnTheScreen();
  },
);
