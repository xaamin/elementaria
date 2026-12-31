import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import { Checkbox, Radio, Select, Textarea } from '@/components/ui/form';
import { QuantityStepper } from '@/components/ui/quantity-stepper';

test('QuantityStepper reads the text from the native end-editing event', async () => {
  const onChange = jest.fn<(value: number) => void>();

  await render(
    <QuantityStepper
      value={1}
      onChange={onChange}
    />,
  );

  await fireEvent(screen.getByDisplayValue('1'), 'endEditing', {
    nativeEvent: { text: '2.5' },
  });

  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(2.5);
  // Controlled: without a new `value` the field shows the current one.
  expect(screen.getByDisplayValue('1')).toBeOnTheScreen();
});

test('Select keeps its label, validation and change handler', async () => {
  const onChange = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Select
      label="Campo"
      error="Requerido"
      isFieldDirty
      placeholder="Elegir"
      options={[{ value: 'uno', label: 'Uno' }]}
      onChange={onChange}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Campo')).toBeOnTheScreen();
  expect(screen.getByText('Requerido')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Campo' }));
  // Select options are actionsheet items without an accessible role.
  await user.press(await screen.findByText('Uno'));

  expect(onChange).toHaveBeenCalledWith('uno');
});

test('Checkbox keeps its label, validation and change handler', async () => {
  const onChange = jest.fn<(checked: boolean) => void>();
  const user = userEvent.setup();

  await render(
    <Checkbox
      label="Campo"
      error="Requerido"
      isFieldDirty
      onChange={onChange}
    />,
  );

  expect(screen.getByText('Requerido')).toBeOnTheScreen();
  await user.press(screen.getByRole('checkbox', { name: 'Campo' }));

  expect(onChange).toHaveBeenCalledWith(true);
});

test('Textarea keeps its label, validation and change handler', async () => {
  const onChangeText = jest.fn<(text: string) => void>();
  const user = userEvent.setup();

  await render(
    <Textarea
      label="Campo"
      error="Requerido"
      isFieldDirty
      placeholder="Notas"
      onChangeText={onChangeText}
    />,
  );

  expect(screen.getByText('Campo')).toBeOnTheScreen();
  expect(screen.getByText('Requerido')).toBeOnTheScreen();

  await user.type(screen.getByLabelText('Campo'), 'a');

  expect(onChangeText).toHaveBeenCalledWith('a');
});

test('Radio keeps its label, validation and change handler', async () => {
  const onChange = jest.fn<(isSelected: boolean) => void>();
  const user = userEvent.setup();

  await render(
    <Radio
      label="Campo"
      error="Requerido"
      value="selected"
      onChange={onChange}
    />,
  );

  expect(screen.getByText('Requerido')).toBeOnTheScreen();

  await user.press(screen.getByRole('radio'));

  expect(onChange).toHaveBeenCalled();
});
