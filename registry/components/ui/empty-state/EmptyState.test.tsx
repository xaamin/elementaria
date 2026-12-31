import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { EmptyState } from '@/components/ui/empty-state';

test('shows the title, every description line and the default image', async () => {
  await render(
    <EmptyState
      title="Sin registros"
      description={[
        'Todavía no hay elementos.',
        'Crea el primero para comenzar.',
      ]}
    />,
  );

  expect(screen.getByText('Sin registros')).toBeOnTheScreen();
  expect(screen.getByText('Todavía no hay elementos.')).toBeOnTheScreen();
  expect(screen.getByText('Crea el primero para comenzar.')).toBeOnTheScreen();
  // The image takes its accessible name from the title when alt is absent.
  expect(screen.getByLabelText('Sin registros')).toBeOnTheScreen();
  expect(screen.queryByRole('button')).not.toBeOnTheScreen();
});

test('a string description renders a single line and alt names the image', async () => {
  await render(
    <EmptyState
      description="No hay facturas."
      image="https://example.com/empty.png"
      alt="Bandeja vacía"
    />,
  );

  expect(screen.getByText('No hay facturas.')).toBeOnTheScreen();
  expect(screen.getByLabelText('Bandeja vacía')).toBeOnTheScreen();
});

test('the action button invokes its callback when pressed', async () => {
  const buttonAction = jest.fn();
  const user = userEvent.setup();

  await render(
    <EmptyState
      title="Sin registros"
      description="Todavía no hay elementos."
      buttonText="Crear"
      buttonAction={buttonAction}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Crear' }));

  expect(buttonAction).toHaveBeenCalledTimes(1);
});
