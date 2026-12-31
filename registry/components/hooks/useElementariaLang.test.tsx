import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { afterEach, expect, jest, test } from '@jest/globals';
import { act, render, screen } from '@testing-library/react-native';

import { setElementariaLang } from '@/components/lib/elementariaLang';
import { Confirm } from '@/components/ui/confirm';

afterEach(async () => {
  await act(async () => setElementariaLang({}));
});

test('los componentes muestran textos en inglés hasta que el proyecto pone los suyos', async () => {
  await render(
    <Confirm
      isOpen
      title="Delete"
      onConfirm={jest.fn()}
      onCancel={jest.fn()}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Cancel')).toBeOnTheScreen();
  expect(screen.getByText('Confirm')).toBeOnTheScreen();

  await act(async () =>
    setElementariaLang({ cancel: 'Cancelar', confirm: 'Confirmar' }),
  );

  expect(await screen.findByText('Cancelar')).toBeOnTheScreen();
  expect(screen.getByText('Confirmar')).toBeOnTheScreen();
});

test('los textos que no se dan usan el inglés como respaldo', async () => {
  setElementariaLang({ cancel: 'Cancelar' });

  await render(
    <Confirm
      isOpen
      title="Delete"
      onConfirm={jest.fn()}
      onCancel={jest.fn()}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Cancelar')).toBeOnTheScreen();
  expect(screen.getByText('Confirm')).toBeOnTheScreen();
});
