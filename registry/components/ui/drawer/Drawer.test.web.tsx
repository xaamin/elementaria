import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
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

test('opening shows a modal dialog with the drawer sections', async () => {
  const user = userEvent.setup();

  render(<ReceivingPanel onClose={() => {}} />, { wrapper: OverlayProvider });

  expect(screen.queryByRole('dialog')).toBeNull();

  await user.click(screen.getByRole('button', { name: 'Ver recepcion' }));

  const dialog = await screen.findByRole('dialog');

  expect(dialog.getAttribute('aria-modal')).toBe('true');
  expect(screen.getByRole('heading', { name: 'Detalle' })).toBeTruthy();
  expect(screen.getByText('Informacion del registro')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Cerrar' })).toBeTruthy();
});

test('escape closes the drawer and reports onClose', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<ReceivingPanel onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver recepcion' }));
  await screen.findByRole('dialog');
  await user.keyboard('{Escape}');

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

test('Drawer.Close closes the drawer and it can be reopened', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(<ReceivingPanel onClose={onClose} />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver recepcion' }));
  await user.click(await screen.findByRole('button', { name: 'Cerrar panel' }));

  expect(onClose).toHaveBeenCalledTimes(1);

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  await user.click(screen.getByRole('button', { name: 'Ver recepcion' }));

  expect(await screen.findByText('Informacion del registro')).toBeTruthy();
});

function StackedPanels() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);

  return (
    <>
      <Button onPress={() => setOuter(true)}>Ver filtros</Button>
      <Drawer
        isOpen={outer}
        anchor="right"
        size="md"
        onClose={() => setOuter(false)}
      >
        <Drawer.Header>
          <Heading size="md">Filtros</Heading>
        </Drawer.Header>
        <Drawer.Body>
          <Button onPress={() => setInner(true)}>Ver guardados</Button>
        </Drawer.Body>
      </Drawer>
      <Drawer
        isOpen={inner}
        anchor="right"
        size="md"
        onClose={() => setInner(false)}
      >
        <Drawer.Header>
          <Heading size="md">Guardados</Heading>
        </Drawer.Header>
      </Drawer>
    </>
  );
}

test('with a drawer over another, escape closes only the one on top', async () => {
  const user = userEvent.setup();

  render(<StackedPanels />, { wrapper: OverlayProvider });

  await user.click(screen.getByRole('button', { name: 'Ver filtros' }));
  await user.click(
    await screen.findByRole('button', { name: 'Ver guardados' }),
  );

  expect(
    await screen.findByRole('heading', { name: 'Guardados' }),
  ).toBeTruthy();

  await user.keyboard('{Escape}');

  await waitFor(() =>
    expect(screen.queryByRole('heading', { name: 'Guardados' })).toBeNull(),
  );
  expect(screen.getByRole('heading', { name: 'Filtros' })).toBeTruthy();

  await user.keyboard('{Escape}');

  await waitFor(() =>
    expect(screen.queryByRole('heading', { name: 'Filtros' })).toBeNull(),
  );
});
