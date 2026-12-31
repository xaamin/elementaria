import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import { afterEach, expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
} from '@/components/ui/toast';
import type { ToastShowOptions } from '@/components/ui/toast';

afterEach(() => {
  jest.restoreAllMocks();
});

// Each toast mounts its own SafeAreaProvider, which waits for native inset
// measurements that Jest never emits unless a parent provider supplies them,
// as the app root does.
const metrics = {
  frame: { x: 0, y: 0, width: 320, height: 640 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

function SaveNotice({
  duration = null,
  onCloseComplete,
}: Pick<ToastShowOptions, 'duration' | 'onCloseComplete'>) {
  const { show, close, closeAll, isActive } = useToast();
  const [toastId, setToastId] = useState('');
  const [status, setStatus] = useState('');

  const notify = () => {
    const id = show({
      placement: 'top',
      duration,
      onCloseComplete,
      render: () => (
        <Toast variant="success">
          <Toast.Title>Operacion completada</Toast.Title>
          <Toast.Description>Los cambios se guardaron.</Toast.Description>
        </Toast>
      ),
    });

    setToastId(id);
  };

  return (
    <>
      <Button onPress={notify}>Mostrar aviso</Button>
      <Button onPress={() => close(toastId)}>Cerrar aviso</Button>
      <Button onPress={() => closeAll()}>Cerrar todos</Button>
      <Button
        onPress={() => setStatus(isActive(toastId) ? 'Activo' : 'Inactivo')}
      >
        Consultar
      </Button>
      <Text>{status}</Text>
    </>
  );
}

test('show renders the toast title and description', async () => {
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  expect(screen.queryByText('Operacion completada')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));

  expect(await screen.findByText('Operacion completada')).toBeOnTheScreen();
  expect(screen.getByText('Los cambios se guardaron.')).toBeOnTheScreen();
});

test('the toast title is an alert announced to screen readers', async () => {
  const announce = jest
    .spyOn(AccessibilityInfo, 'announceForAccessibility')
    .mockImplementation(() => {});
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));

  expect(
    await screen.findByRole('alert', { name: 'Operacion completada' }),
  ).toBeOnTheScreen();
  expect(announce).toHaveBeenCalledWith('Operacion completada');
});

test('close removes the toast by id and reports onCloseComplete', async () => {
  const onCloseComplete = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice onCloseComplete={onCloseComplete} />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));
  await screen.findByText('Operacion completada');
  await user.press(screen.getByRole('button', { name: 'Cerrar aviso' }));

  await waitFor(() => {
    expect(screen.queryByText('Operacion completada')).not.toBeOnTheScreen();
  });
  await waitFor(() => {
    expect(onCloseComplete).toHaveBeenCalledTimes(1);
  });
});

test('closeAll removes every visible toast', async () => {
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));
  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));

  expect(await screen.findAllByText('Operacion completada')).toHaveLength(2);

  await user.press(screen.getByRole('button', { name: 'Cerrar todos' }));

  await waitFor(() => {
    expect(screen.queryByText('Operacion completada')).not.toBeOnTheScreen();
  });
});

test('isActive reports whether the shown toast is still visible', async () => {
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));
  await screen.findByText('Operacion completada');
  await user.press(screen.getByRole('button', { name: 'Consultar' }));

  expect(screen.getByText('Activo')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Cerrar aviso' }));

  await waitFor(() => {
    expect(screen.queryByText('Operacion completada')).not.toBeOnTheScreen();
  });

  await user.press(screen.getByRole('button', { name: 'Consultar' }));

  expect(screen.getByText('Inactivo')).toBeOnTheScreen();
});

test('a toast with a duration closes on its own', async () => {
  const user = userEvent.setup();

  await render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OverlayProvider>
        <ToastProvider>
          <SaveNotice duration={50} />
        </ToastProvider>
      </OverlayProvider>
    </SafeAreaProvider>,
  );

  await user.press(screen.getByRole('button', { name: 'Mostrar aviso' }));

  expect(await screen.findByText('Operacion completada')).toBeOnTheScreen();

  await waitFor(() => {
    expect(screen.queryByText('Operacion completada')).not.toBeOnTheScreen();
  });
});

test('the named title and description exports render text', async () => {
  await render(
    <Toast>
      <ToastTitle>Aviso</ToastTitle>
      <ToastDescription>Detalle del aviso</ToastDescription>
    </Toast>,
  );

  expect(screen.getByText('Aviso')).toBeOnTheScreen();
  expect(screen.getByText('Detalle del aviso')).toBeOnTheScreen();
});
