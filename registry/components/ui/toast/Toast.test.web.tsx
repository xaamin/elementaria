import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Toast, useToast } from '@/components/ui/toast';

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
function SaveNotice() {
  const { show, close } = useToast();
  const [toastId, setToastId] = useState('');

  const notify = () => {
    const id = show({
      placement: 'top',
      duration: null,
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
    </>
  );
}

test('show renders the toast as an assertive alert until it is closed', async () => {
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <ToastProvider>
        <SaveNotice />
      </ToastProvider>
    </OverlayProvider>,
  );

  expect(screen.queryByRole('alert')).toBeNull();

  await user.click(screen.getByRole('button', { name: 'Mostrar aviso' }));

  const title = await screen.findByRole('alert');

  expect(title.textContent).toBe('Operacion completada');
  expect(title.getAttribute('aria-live')).toBe('assertive');
  expect(screen.getByText('Los cambios se guardaron.')).toBeTruthy();

  await user.click(screen.getByRole('button', { name: 'Cerrar aviso' }));

  await waitFor(() => {
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
