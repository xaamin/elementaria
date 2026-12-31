import { expect, jest, test } from '@jest/globals';
import { fireEvent, render, screen } from '@testing-library/react-native';

import { Switch } from '@/components/ui/switch';
import type { SwitchProps } from '@/components/ui/switch';

test('the switch is named by its accessibility label and shows its value', async () => {
  await render(
    <Switch
      value
      accessibilityLabel="Activo"
    />,
  );

  expect(screen.getByRole('switch', { name: 'Activo' })).toBeChecked();

  await screen.rerender(
    <Switch
      value={false}
      accessibilityLabel="Activo"
    />,
  );

  expect(screen.getByRole('switch', { name: 'Activo' })).not.toBeChecked();
});

test('toggling the switch notifies the change', async () => {
  const onChange = jest.fn<NonNullable<SwitchProps['onChange']>>();

  await render(
    <Switch
      value={false}
      accessibilityLabel="Activo"
      onChange={onChange}
    />,
  );

  // The native switch reports toggles through its value change event.
  await fireEvent(
    screen.getByRole('switch', { name: 'Activo' }),
    'valueChange',
    true,
  );

  expect(onChange).toHaveBeenCalledTimes(1);
});

test('a disabled switch asks the native control to disable itself', async () => {
  await render(
    <Switch
      value={false}
      accessibilityLabel="Activo"
      disabled
    />,
  );

  // The iOS native switch receives `disabled` without an accessibility state,
  // so the platform contract is the flag received by the native control.
  expect(screen.getByRole('switch', { name: 'Activo' })).toHaveProp(
    'disabled',
    true,
  );

  await screen.rerender(
    <Switch
      value={false}
      accessibilityLabel="Activo"
    />,
  );

  expect(screen.getByRole('switch', { name: 'Activo' })).not.toHaveProp(
    'disabled',
    true,
  );
});

test('a right positioned label is visible next to the switch', async () => {
  await render(
    <Switch
      value
      label="Activo"
      labelPosition="right"
    />,
  );

  expect(screen.getByText('Activo')).toBeOnTheScreen();
  expect(screen.getByRole('switch')).toBeChecked();
});

test.each<SwitchProps['labelPosition']>(['left', 'right', undefined])(
  'the label is shown once for position %s',
  async (labelPosition) => {
    await render(
      <Switch
        value
        label="Activo"
        labelPosition={labelPosition}
      />,
    );

    expect(screen.getAllByText('Activo')).toHaveLength(1);
  },
);

test('the visible label names the switch', async () => {
  await render(
    <Switch
      value
      label="Activo"
      labelPosition="right"
    />,
  );

  expect(screen.getByRole('switch', { name: 'Activo' })).toBeOnTheScreen();
});
