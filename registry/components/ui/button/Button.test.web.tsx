import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button, type ButtonProps } from '@/components/ui/button';

test('web users can activate a button by its accessible name with the keyboard', async () => {
  const onPress = jest.fn<NonNullable<ButtonProps['onPress']>>();
  const user = userEvent.setup();

  render(
    <Button
      onPress={onPress}
      accessibilityLabel="Guardar factura"
    >
      Guardar
    </Button>,
  );

  await user.tab();
  await user.keyboard('{Enter}');

  expect(document.activeElement).toBe(
    screen.getByRole('button', { name: 'Guardar factura' }),
  );
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('web loading blocks keyboard activation until the button is enabled again', async () => {
  const onPress = jest.fn<NonNullable<ButtonProps['onPress']>>();
  const user = userEvent.setup();
  const { rerender } = render(
    <Button
      onPress={onPress}
      indeterminate
    >
      Guardar
    </Button>,
  );

  const button = screen.getByRole('button', { name: 'Guardar' });

  expect(button.getAttribute('aria-disabled')).toBe('true');

  await user.tab();
  await user.keyboard('{Enter}');

  expect(document.activeElement).not.toBe(button);
  expect(onPress).not.toHaveBeenCalled();

  rerender(<Button onPress={onPress}>Guardar</Button>);

  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('web announces the chosen option of a group of buttons as selected', () => {
  render(
    <>
      <Button accessibilityState={{ selected: true }}>7 d</Button>
      <Button accessibilityState={{ selected: false }}>30 d</Button>
    </>,
  );

  expect(
    screen.getByRole('button', { name: '7 d' }).getAttribute('aria-selected'),
  ).toBe('true');
  expect(
    screen.getByRole('button', { name: '30 d' }).getAttribute('aria-selected'),
  ).toBe('false');
});
