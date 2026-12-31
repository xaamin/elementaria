import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  within,
} from '@testing-library/react-native';

import { Button, type ButtonProps } from '@/components/ui/button';
import { AddIcon } from '@/components/ui/icon';

test('pressing the labelled button invokes both supported callbacks in order', async () => {
  const calls: string[] = [];
  const user = userEvent.setup();

  await render(
    <Button
      onPress={() => calls.push('press')}
      onClick={() => calls.push('click')}
    >
      Guardar
    </Button>,
  );

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(calls).toEqual(['press', 'click']);
});

test.each<ButtonProps>([
  { children: 'Guardar', disabled: true },
  { children: 'Guardar', isDisabled: true },
  { children: 'Guardar', indeterminate: true },
])(
  'blocked buttons do not submit and can be enabled again: %j',
  async (props) => {
    const onPress = jest.fn<NonNullable<ButtonProps['onPress']>>();
    const onClick = jest.fn<NonNullable<ButtonProps['onClick']>>();
    const user = userEvent.setup();

    await render(
      <Button
        {...props}
        accessibilityLabel="Guardar"
        onPress={onPress}
        onClick={onClick}
      />,
    );

    expect(screen.getByRole('button', { name: 'Guardar' })).toBeDisabled();

    await user.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(onPress).not.toHaveBeenCalled();
    expect(onClick).not.toHaveBeenCalled();

    await screen.rerender(
      <Button
        onPress={onPress}
        onClick={onClick}
      >
        Guardar
      </Button>,
    );
    await user.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
  },
);

test.each<ButtonProps>([
  {
    children: 'Agregar',
    rounded: true,
    block: true,
    outline: true,
    size: 'xl',
  },
  { children: 'Agregar', icon: true, rounded: true, size: 'sm' },
  { children: 'Agregar', icon: true, variant: 'ghost' },
  { children: 'Agregar', rounded: 'sm' },
  { children: 'Agregar', variant: 'ghost' },
  { children: 'Agregar', variant: 'link', outline: true },
  { children: 'Agregar', variant: 'secondary' },
  { children: 'Agregar', variant: 'neutral' },
  { children: 'Agregar', variant: 'neutral', outline: true },
])(
  'presentation variants render icon and text children once: %j',
  async (props) => {
    await render(
      <Button {...props}>
        <Button.Icon as={AddIcon} />
        Agregar
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Agregar' });
    // Icons are drawn as SVG without an accessible role of their own.
    const icons = JSON.stringify(button.toJSON()).split('"RNSVGSvgView"');

    expect(icons).toHaveLength(2);
    expect(within(button).getAllByText('Agregar')).toHaveLength(1);
  },
);

test('the chosen option of a group of buttons is announced as selected', async () => {
  await render(
    <>
      <Button accessibilityState={{ selected: true }}>7 d</Button>
      <Button accessibilityState={{ selected: false }}>30 d</Button>
    </>,
  );

  expect(screen.getByRole('button', { name: '7 d' })).toBeSelected();
  expect(screen.getByRole('button', { name: '30 d' })).not.toBeSelected();
});
