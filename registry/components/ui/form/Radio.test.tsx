import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Radio } from '@/components/ui/form';
import type { RadioProps } from '@/components/ui/form';

test('the radio shows its label and starts unselected', async () => {
  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
    />,
  );

  expect(screen.getByRole('radio')).not.toBeChecked();
  expect(screen.getByText('Persona fisica')).toBeOnTheScreen();
});

test('the radio is named by its label', async () => {
  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
    />,
  );

  expect(
    screen.getByRole('radio', { name: 'Persona fisica' }),
  ).toBeOnTheScreen();
});

test('pressing the radio selects it and reports the press', async () => {
  const onPress = jest.fn<NonNullable<RadioProps['onPress']>>();
  const user = userEvent.setup();

  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
      onPress={onPress}
    />,
  );

  await user.press(screen.getByRole('radio'));

  expect(onPress).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('radio')).toBeChecked();
});

test('selecting the radio reports it through onChange', async () => {
  const onChange = jest.fn<NonNullable<RadioProps['onChange']>>();
  const user = userEvent.setup();

  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
      onChange={onChange}
    />,
  );

  await user.press(screen.getByRole('radio'));

  expect(onChange).toHaveBeenCalledWith(true);
});

test('a disabled radio cannot be selected', async () => {
  const onPress = jest.fn<NonNullable<RadioProps['onPress']>>();
  const user = userEvent.setup();

  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
      disabled
      onPress={onPress}
    />,
  );

  expect(screen.getByRole('radio')).toBeDisabled();

  await user.press(screen.getByRole('radio'));

  expect(onPress).not.toHaveBeenCalled();
  expect(screen.getByRole('radio')).not.toBeChecked();
});

test('a radio shows its validation message', async () => {
  await render(
    <Radio
      value="fisica"
      label="Persona fisica"
      error="Elige una opcion"
    />,
  );

  expect(
    screen.getByRole('alert', { name: 'Elige una opcion' }),
  ).toBeOnTheScreen();
});
