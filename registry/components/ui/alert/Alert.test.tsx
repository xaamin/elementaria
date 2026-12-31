import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react-native';
import { useState } from 'react';

import { Alert } from '@/components/ui/alert';
import type { AlertProps } from '@/components/ui/alert';
import { Text } from '@/components/ui/text';

test.each<NonNullable<AlertProps['variant']>>([
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
  'neutral',
])('%s alerts announce their title and message', async (variant) => {
  await render(
    <Alert
      variant={variant}
      title="Atención"
    >
      Revisa los datos antes de continuar.
    </Alert>,
  );

  expect(screen.getByRole('header', { name: 'Atención' })).toBeOnTheScreen();
  expect(
    screen.getByText('Revisa los datos antes de continuar.'),
  ).toBeOnTheScreen();
});

test('element descriptions and element children render inside the alert', async () => {
  await render(
    <Alert description={<Text>Se guardará como borrador.</Text>}>
      <Text>Faltan campos obligatorios.</Text>
    </Alert>,
  );

  expect(screen.getByText('Faltan campos obligatorios.')).toBeOnTheScreen();
  expect(screen.getByText('Se guardará como borrador.')).toBeOnTheScreen();
});

test('string descriptions render on native', async () => {
  await render(<Alert description="Se guardará como borrador." />);

  expect(screen.getByText('Se guardará como borrador.')).toBeOnTheScreen();
});

test('compound heading and description members render their content', async () => {
  await render(
    <Alert>
      <Alert.Heading>Factura timbrada</Alert.Heading>
      <Alert.Description>
        <Text>El folio fiscal está disponible.</Text>
      </Alert.Description>
    </Alert>,
  );

  expect(
    screen.getByRole('header', { name: 'Factura timbrada' }),
  ).toBeOnTheScreen();
  expect(
    screen.getByText('El folio fiscal está disponible.'),
  ).toBeOnTheScreen();
});

test('show={false} hides the alert and show={true} brings it back', async () => {
  await render(<Alert show={false}>Oculta</Alert>);

  expect(screen.queryByText('Oculta')).not.toBeOnTheScreen();

  await screen.rerender(<Alert show>Oculta</Alert>);

  expect(screen.getByText('Oculta')).toBeOnTheScreen();
});

test('alerts without dismissible render no close control', async () => {
  await render(<Alert onClose={() => undefined}>Sin conexión</Alert>);

  expect(screen.getByText('Sin conexión')).toBeOnTheScreen();
  expect(screen.queryByRole('button')).not.toBeOnTheScreen();
});

test('dismissible alerts render a close button that calls onClose', async () => {
  const onClose = jest.fn();

  await render(
    <Alert
      dismissible
      onClose={onClose}
    >
      Sin conexión
    </Alert>,
  );

  expect(screen.getByText('Sin conexión')).toBeOnTheScreen();

  await fireEvent.press(screen.getByRole('button', { name: 'Close notice' }));

  expect(onClose).toHaveBeenCalledTimes(1);
});

test('the consumer hides a dismissed alert through show', async () => {
  function DismissibleAlert() {
    const [show, setShow] = useState(true);

    return (
      <Alert
        dismissible
        show={show}
        onClose={() => setShow(false)}
      >
        Sin conexión
      </Alert>
    );
  }

  await render(<DismissibleAlert />);

  await fireEvent.press(screen.getByRole('button', { name: 'Close notice' }));

  expect(screen.queryByText('Sin conexión')).not.toBeOnTheScreen();
});

test('alerts are exposed with the alert role on native', async () => {
  await render(<Alert title="Atención">Sin conexión</Alert>);

  const alert = screen.getByRole('alert');

  expect(within(alert).getByText('Sin conexión')).toBeOnTheScreen();
});

test('text split in several fragments renders as one message', async () => {
  const error = 'Network unavailable.';

  await render(
    <Alert variant="danger">{error} Pulsa de nuevo para reintentar.</Alert>,
  );

  expect(
    screen.getByText('Network unavailable. Pulsa de nuevo para reintentar.'),
  ).toBeOnTheScreen();
});
