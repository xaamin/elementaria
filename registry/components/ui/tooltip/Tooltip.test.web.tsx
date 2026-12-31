import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';
import type { TooltipProps } from '@/components/ui/tooltip';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);
// The package entry is ESM-only and Jest does not transform it; its CommonJS
// build keeps the real animation components.
jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

const trigger: TooltipProps['trigger'] = (triggerProps) => (
  <Pressable
    {...triggerProps}
    accessibilityRole="button"
    accessibilityLabel="Informacion del campo"
  >
    <Text>Ayuda</Text>
  </Pressable>
);

test('hovering the trigger shows the tooltip and leaving hides it', async () => {
  const onOpen = jest.fn<() => void>();
  const onClose = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
    <Tooltip
      trigger={trigger}
      onOpen={onOpen}
      onClose={onClose}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryAllByRole('tooltip')).toHaveLength(0);

  await user.hover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  expect(
    await screen.findByRole('button', {
      name: 'Informacion del campo',
      description: 'Descripcion breve del campo.',
    }),
  ).toBeTruthy();
  expect(onOpen).toHaveBeenCalledTimes(1);

  await user.unhover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  await waitFor(() => {
    expect(screen.queryAllByRole('tooltip')).toHaveLength(0);
  });
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('keyboard focus shows the tooltip and escape dismisses it', async () => {
  const user = userEvent.setup();

  render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await user.tab();

  expect(await screen.findByText('Descripcion breve del campo.')).toBeTruthy();

  await user.keyboard('{Escape}');

  await waitFor(() => {
    expect(screen.queryAllByRole('tooltip')).toHaveLength(0);
  });
});

test('clicking the trigger closes an open tooltip', async () => {
  const user = userEvent.setup();

  render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await user.hover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );
  await screen.findByText('Descripcion breve del campo.');
  await user.click(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  await waitFor(() => {
    expect(screen.queryAllByRole('tooltip')).toHaveLength(0);
  });
});

test('a disabled tooltip stays hidden on hover', async () => {
  const onOpen = jest.fn<() => void>();
  const user = userEvent.setup();

  render(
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

  await user.hover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  expect(screen.queryAllByRole('tooltip')).toHaveLength(0);
  expect(onOpen).not.toHaveBeenCalled();
});

test('hasArrow draws a decorative arrow toward the trigger', async () => {
  const user = userEvent.setup();

  render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
      placement="top"
      hasArrow
      arrowSize={16}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await user.hover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  const content = (await screen.findAllByRole('tooltip')).at(-1)!;
  const arrow = content.querySelector('[aria-hidden="true"]');

  expect(arrow).not.toBeNull();
  expect(getComputedStyle(arrow!).borderTopWidth).toBe('8px');
  expect(getComputedStyle(arrow!).top).toBe('100%');
  expect(
    await screen.findByRole('button', {
      name: 'Informacion del campo',
      description: 'Descripcion breve del campo.',
    }),
  ).toBeTruthy();
});

test('tooltips without hasArrow draw no arrow', async () => {
  const user = userEvent.setup();

  render(
    <Tooltip
      trigger={trigger}
      openDelay={0}
    >
      <Tooltip.Content>Descripcion breve del campo.</Tooltip.Content>
    </Tooltip>,
    { wrapper: OverlayProvider },
  );

  await user.hover(
    screen.getByRole('button', { name: 'Informacion del campo' }),
  );

  const content = (await screen.findAllByRole('tooltip')).at(-1)!;

  expect(content.querySelector('[aria-hidden="true"]')).toBeNull();
});
