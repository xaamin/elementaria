import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';
import { useState } from 'react';

import { QuantityStepper } from '@/components/ui/quantity-stepper';

function Cantidad({ onChange }: { onChange: (value: number) => void }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <QuantityStepper
      value={quantity}
      onChange={(value) => {
        setQuantity(value);
        onChange(value);
      }}
    />
  );
}

test('plus and minus emit the next value from the consumer value', async () => {
  const onChange = jest.fn<(value: number) => void>();
  const user = userEvent.setup();

  await render(
    <QuantityStepper
      value={3}
      onChange={onChange}
    />,
  );

  expect(screen.getByDisplayValue('3')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Increase quantity' }));

  expect(onChange).toHaveBeenLastCalledWith(4);

  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));

  expect(onChange).toHaveBeenLastCalledWith(2);

  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));

  // The steps are relative to the value prop, which the consumer did not change.
  expect(onChange).toHaveBeenLastCalledWith(2);
  expect(onChange).toHaveBeenCalledTimes(3);
});

test('a controlled quantity follows each step and has no lower bound', async () => {
  const onChange = jest.fn<(value: number) => void>();
  const user = userEvent.setup();

  await render(<Cantidad onChange={onChange} />);

  await user.press(screen.getByRole('button', { name: 'Increase quantity' }));
  await user.press(screen.getByRole('button', { name: 'Increase quantity' }));

  expect(screen.getByDisplayValue('3')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));
  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));
  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));
  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));

  expect(screen.getByDisplayValue('-1')).toBeOnTheScreen();
  expect(onChange).toHaveBeenLastCalledWith(-1);
});

test('typing a quantity emits it when editing ends', async () => {
  const onChange = jest.fn<(value: number) => void>();
  const user = userEvent.setup();

  await render(<Cantidad onChange={onChange} />);

  await user.type(screen.getByLabelText('Quantity'), '2');

  expect(onChange).toHaveBeenLastCalledWith(12);
  expect(screen.getByDisplayValue('12')).toBeOnTheScreen();
});

test('clearing the quantity restores the consumer value', async () => {
  const onChange = jest.fn<(value: number) => void>();
  const user = userEvent.setup();

  await render(
    <QuantityStepper
      value={5}
      onChange={onChange}
    />,
  );

  await user.clear(screen.getByLabelText('Quantity'));

  // End editing restores the text and the following blur emits it again.
  expect(onChange.mock.calls).toEqual([[5]]);
  expect(screen.getByDisplayValue('5')).toBeOnTheScreen();
});

test('a typed numeric prefix is emitted as its number', async () => {
  const onChange = jest.fn<(value: number) => void>();
  const user = userEvent.setup();

  await render(
    <QuantityStepper
      value={5}
      onChange={onChange}
    />,
  );

  await user.type(screen.getByLabelText('Quantity'), 'abc');

  expect(onChange).toHaveBeenLastCalledWith(5);
});

test('a new consumer value replaces the displayed quantity', async () => {
  await render(
    <QuantityStepper
      value={2}
      onChange={jest.fn()}
    />,
  );

  await screen.rerender(
    <QuantityStepper
      value={7}
      onChange={jest.fn()}
    />,
  );

  expect(screen.getByDisplayValue('7')).toBeOnTheScreen();
});

test('the field shows the consumer value when it clamps the emitted number', async () => {
  const user = userEvent.setup();

  function CantidadMinima() {
    const [quantity, setQuantity] = useState(1);

    return (
      <QuantityStepper
        value={quantity}
        onChange={(value) => setQuantity(Math.max(1, value))}
      />
    );
  }

  await render(<CantidadMinima />);

  await user.press(screen.getByRole('button', { name: 'Decrease quantity' }));

  expect(screen.getByDisplayValue('1')).toBeOnTheScreen();
  expect(screen.queryByDisplayValue('0')).not.toBeOnTheScreen();

  // userEvent appends to the current text, so replace it with a change event.
  await fireEvent.changeText(screen.getByLabelText('Quantity'), '0');

  expect(screen.getByDisplayValue('0')).toBeOnTheScreen();

  await fireEvent(screen.getByLabelText('Quantity'), 'endEditing', {
    nativeEvent: { text: '0' },
  });

  expect(screen.getByDisplayValue('1')).toBeOnTheScreen();
  expect(screen.queryByDisplayValue('0')).not.toBeOnTheScreen();
});
