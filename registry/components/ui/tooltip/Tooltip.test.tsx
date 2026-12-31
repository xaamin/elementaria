import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';
import type { TooltipProps } from '@/components/ui/tooltip';

const trigger: TooltipProps['trigger'] = (triggerProps) => (
  <Pressable
    {...triggerProps}
    accessibilityRole="button"
    accessibilityLabel="Informacion del campo"
  >
    <Text>Ayuda</Text>
  </Pressable>
);

test('a tooltip starts closed and shows only its trigger', async () => {
  await render(
    <Tooltip trigger={trigger}>
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  expect(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  ).toBeOnTheScreen();
  expect(
    screen.queryByText('Descripcion breve del campo.'),
  ).not.toBeOnTheScreen();
});

test('focusing the trigger opens the tooltip and reports onOpen', async () => {
  const onOpen = jest.fn<() => void>();

  await render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
      onOpen={onOpen}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await fireEvent(
    screen.getByRole('button', { name: 'Informacion del campo' }),
    'focus',
  );

  expect(
    await screen.findByText('Descripcion breve del campo.'),
  ).toBeOnTheScreen();
  expect(onOpen).toHaveBeenCalledTimes(1);
});

test('pressing the trigger closes an open tooltip and reports onClose', async () => {
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  await render(
    <Tooltip
      trigger={trigger}
      defaultIsOpen
      onClose={onClose}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Descripcion breve del campo.')).toBeOnTheScreen();

  await user.press(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  await waitFor(() => {
    expect(
      screen.queryByText('Descripcion breve del campo.'),
    ).not.toBeOnTheScreen();
  });
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('a disabled tooltip stays closed when its trigger gets focus', async () => {
  const onOpen = jest.fn<() => void>();

  await render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
      isDisabled
      onOpen={onOpen}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await fireEvent(
    screen.getByRole('button', { name: 'Informacion del campo' }),
    'focus',
  );

  expect(
    screen.queryByText('Descripcion breve del campo.'),
  ).not.toBeOnTheScreen();
  expect(onOpen).not.toHaveBeenCalled();
});

test('a controlled tooltip follows isOpen', async () => {
  await render(
    <Tooltip
      trigger={trigger}
      isOpen
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Descripcion breve del campo.')).toBeOnTheScreen();

  await screen.rerender(
    <Tooltip
      trigger={trigger}
      isOpen={false}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
  );

  await waitFor(() => {
    expect(
      screen.queryByText('Descripcion breve del campo.'),
    ).not.toBeOnTheScreen();
  });
});

test('tooltip content keeps custom elements and Tooltip.Text', async () => {
  await render(
    <Tooltip
      trigger={trigger}
      defaultIsOpen
    >
      <Tooltip.Content>
        <Tooltip.Text>Linea uno</Tooltip.Text>
        <Text>Linea dos</Text>
      </Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Linea uno')).toBeOnTheScreen();
  expect(screen.getByText('Linea dos')).toBeOnTheScreen();
});
