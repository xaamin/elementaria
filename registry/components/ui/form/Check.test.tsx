import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Check } from '@/components/ui/form';

test('Check renders a checkbox by default and reports the next checked value', async () => {
  const onChange = jest.fn<(isSelected: boolean) => void>();
  const user = userEvent.setup();

  await render(
    <Check
      label="Activo"
      isChecked={false}
      onChange={onChange}
    />,
  );

  expect(screen.queryByRole('radio')).toBeNull();

  await user.press(screen.getByRole('checkbox', { name: 'Activo' }));

  expect(onChange).toHaveBeenCalledWith(true);
});

test('Check with type radio renders a selectable radio', async () => {
  const onPress = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <Check
      type="radio"
      value="si"
      label="Si"
      onPress={onPress}
    />,
  );

  expect(screen.queryByRole('checkbox')).toBeNull();
  expect(screen.getByText('Si')).toBeOnTheScreen();

  await user.press(screen.getByRole('radio'));

  expect(onPress).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('radio')).toBeChecked();
});
