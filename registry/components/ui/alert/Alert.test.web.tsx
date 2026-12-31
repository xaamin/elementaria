import { expect, jest, test } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Alert } from '@/components/ui/alert';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('alerts expose the alert role with title, message and description', () => {
  render(
    <Alert
      variant="danger"
      title="No se pudo guardar"
      description="Intenta de nuevo."
    >
      El RFC no es válido.
    </Alert>,
  );

  const alert = screen.getByRole('alert');

  expect(
    within(alert).getByRole('heading', {
      name: 'No se pudo guardar',
      level: 5,
    }),
  ).toBeTruthy();
  expect(within(alert).getByText('El RFC no es válido.')).toBeTruthy();
  expect(within(alert).getByText('Intenta de nuevo.')).toBeTruthy();
});

test('show={false} removes the alert', () => {
  render(<Alert show={false}>Oculta</Alert>);

  expect(screen.queryByRole('alert')).toBeNull();
});

test('dismissible alerts expose a close button that calls onClose', async () => {
  const onClose = jest.fn();

  const user = userEvent.setup();

  render(
    <Alert
      dismissible
      onClose={onClose}
    >
      Sin conexión
    </Alert>,
  );

  const alert = screen.getByRole('alert');

  await user.click(within(alert).getByRole('button', { name: 'Close notice' }));

  expect(onClose).toHaveBeenCalledTimes(1);
});

test('alerts without dismissible have no close button', () => {
  render(<Alert onClose={() => undefined}>Sin conexión</Alert>);

  expect(screen.queryByRole('button')).toBeNull();
});
