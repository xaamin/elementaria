import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { afterEach, expect, jest, test } from '@jest/globals';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DateInput } from '@/components/ui/form';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

afterEach(() => {
  resizeViewport(0);
});

function resizeViewport(width: number) {
  Object.defineProperty(document.documentElement, 'clientWidth', {
    configurable: true,
    value: width,
  });
  Object.defineProperty(document.documentElement, 'clientHeight', {
    configurable: true,
    value: 900,
  });

  act(() => {
    window.dispatchEvent(new Event('resize'));
  });
}

test.each<[number, 'auto' | 'modal' | undefined, boolean]>([
  [390, 'auto', false],
  [640, 'auto', false],
  [767, 'auto', false],
  [768, 'auto', true],
  [1280, 'auto', true],
  [1280, undefined, false],
  [1280, 'modal', false],
])(
  'at %ipx the %s presentation opens a panel: %s',
  async (width, presentation, panel) => {
    const user = userEvent.setup();

    resizeViewport(width);
    render(
      <DateInput
        label="Date"
        value="2026-03-08"
        presentation={presentation}
      />,
      { wrapper: OverlayProvider },
    );

    await user.click(screen.getByRole('button', { name: 'Date: 2026-03-08' }));

    expect(screen.getByText('March 2026')).toBeTruthy();
    expect(screen.queryByRole('dialog', { name: 'Date' }) !== null).toBe(panel);
    expect(screen.queryByRole('heading', { name: 'Date' }) !== null).toBe(
      !panel,
    );
  },
);

test('panel label is opt-in without hiding the field label or accessible name', async () => {
  const user = userEvent.setup();

  resizeViewport(1024);

  const { rerender } = render(
    <DateInput
      presentation="auto"
      label="Fecha de expedición"
      accessibilityLabel="Choose a date"
    />,
    { wrapper: OverlayProvider },
  );

  await user.click(
    screen.getByRole('button', { name: 'Choose a date: No date' }),
  );

  const panel = screen.getByRole('dialog', { name: 'Choose a date' });

  expect(screen.getByText('Fecha de expedición')).toBeTruthy();
  expect(panel.textContent).not.toContain('Choose a date');

  rerender(
    <DateInput
      presentation="auto"
      label="Fecha de expedición"
      accessibilityLabel="Choose a date"
      showPanelLabel
    />,
  );

  expect(
    screen.getByRole('dialog', { name: 'Choose a date' }).textContent,
  ).toContain('Choose a date');

  rerender(
    <DateInput
      presentation="auto"
      label="Fecha de expedición"
      accessibilityLabel="Choose a date"
      showPanelLabel={false}
    />,
  );

  expect(
    screen.getByRole('dialog', { name: 'Choose a date' }).textContent,
  ).not.toContain('Choose a date');
});

test('panel emits ISO days, restores focus on dismiss and closes when blocked', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  resizeViewport(1024);

  const { rerender } = render(
    <DateInput
      presentation="auto"
      label="Date"
      value="2026-03-08"
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );
  const trigger = screen.getByRole('button', { name: 'Date: 2026-03-08' });

  await user.click(trigger);

  expect(screen.getByRole('dialog', { name: 'Date' }).style.width).toBe(
    '360px',
  );

  await user.keyboard('{Escape}');

  expect(screen.queryByRole('dialog', { name: 'Date' })).toBeNull();
  expect(document.activeElement).toBe(trigger);
  expect(onChangeText).not.toHaveBeenCalled();

  await user.click(trigger);
  await user.click(screen.getByText('9'));

  expect(onChangeText.mock.calls).toEqual([['2026-03-09']]);
  expect(screen.queryByRole('dialog', { name: 'Date' })).toBeNull();
  expect(document.activeElement).toBe(trigger);

  await user.click(trigger);

  rerender(
    <DateInput
      presentation="auto"
      label="Date"
      value="2026-03-08"
      onChangeText={onChangeText}
      isReadOnly
    />,
  );

  expect(screen.queryByRole('dialog', { name: 'Date' })).toBeNull();
  expect(
    screen
      .getByRole('button', { name: 'Date: 2026-03-08' })
      .getAttribute('aria-disabled'),
  ).toBe('true');
});

test('resizing an open auto calendar preserves its month and emits nothing', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  resizeViewport(768);
  render(
    <DateInput
      presentation="auto"
      label="Date"
      value="2026-12-31"
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );

  await user.click(screen.getByRole('button', { name: 'Date: 2026-12-31' }));
  await user.click(screen.getByRole('button', { name: 'Next month' }));

  expect(screen.getByText('January 2027')).toBeTruthy();

  resizeViewport(767);

  expect(screen.getByRole('heading', { name: 'Date' })).toBeTruthy();
  expect(screen.getByText('January 2027')).toBeTruthy();

  resizeViewport(768);

  expect(screen.getByRole('dialog', { name: 'Date' })).toBeTruthy();
  expect(screen.getByText('January 2027')).toBeTruthy();
  expect(onChangeText).not.toHaveBeenCalled();
});

test('the panel title selects a year and month before the day', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  resizeViewport(1024);
  render(
    <DateInput
      presentation="auto"
      allowYearNavigation
      label="Date"
      value="2026-03-08"
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );

  await user.click(screen.getByRole('button', { name: 'Date: 2026-03-08' }));
  await user.click(
    screen.getByRole('button', { name: 'Change month and year' }),
  );
  await user.click(screen.getByRole('button', { name: 'Previous years' }));
  await user.click(screen.getByRole('button', { name: '2012' }));
  await user.click(screen.getByRole('button', { name: 'July' }));

  expect(screen.getByText('July 2012')).toBeTruthy();

  await user.click(screen.getByText('15'));

  expect(onChangeText.mock.calls).toEqual([['2012-07-15']]);
  expect(screen.queryByRole('dialog', { name: 'Date' })).toBeNull();
});
