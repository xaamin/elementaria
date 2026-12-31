import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Checkbox, type CheckboxProps } from '@/components/ui/checkbox';

const minusMark = '"d":"M5 12h14"';
const checkMark = '"d":"M20 6L9 17L4 12"';

test('partial selection draws a minus mark while unchecked and the check mark once checked', async () => {
  await render(
    <Checkbox
      isIndeterminate
      isChecked={false}
    >
      Todas
    </Checkbox>,
  );

  const partial = JSON.stringify(screen.getByRole('checkbox').toJSON());

  expect(screen.getByRole('checkbox', { name: 'Todas' })).not.toBeChecked();
  expect(partial).toContain(minusMark);
  expect(partial).not.toContain(checkMark);

  await screen.rerender(<Checkbox isChecked={false}>Todas</Checkbox>);

  const unchecked = JSON.stringify(screen.getByRole('checkbox').toJSON());

  expect(unchecked).not.toContain(minusMark);
  expect(unchecked).not.toContain(checkMark);

  await screen.rerender(<Checkbox isChecked>Todas</Checkbox>);

  const checked = JSON.stringify(screen.getByRole('checkbox').toJSON());

  expect(screen.getByRole('checkbox')).toBeChecked();
  expect(checked).toContain(checkMark);
  expect(checked).not.toContain(minusMark);
});

test('pressing the checkbox reports the next checked value', async () => {
  const onChange = jest.fn<NonNullable<CheckboxProps['onChange']>>();
  const user = userEvent.setup();

  await render(
    <Checkbox
      isChecked={false}
      onChange={onChange}
    >
      Acepto
    </Checkbox>,
  );

  await user.press(screen.getByRole('checkbox', { name: 'Acepto' }));

  expect(onChange).toHaveBeenCalledWith(true);
});
