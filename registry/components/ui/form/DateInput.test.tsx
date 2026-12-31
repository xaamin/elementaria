import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { afterEach, expect, jest, test } from '@jest/globals';
import { toDateId } from '@marceloterreiro/flash-calendar';
import { render, screen, userEvent } from '@testing-library/react-native';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Platform } from 'react-native';

import { DateInput, type DateInputProps } from '@/components/ui/form';

// FlashList only ships ESM; the single-month Calendar never renders it.
jest.mock('@shopify/flash-list', () => ({
  FlashList:
    jest.requireActual<typeof import('react-native')>('react-native').FlatList,
}));

// The modal animations use the CommonJS build of the same package.
jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const selectedDayStyle = { color: '#FFFFFF' };

afterEach(() => {
  jest.restoreAllMocks();
});

function monthTitle(date: Date) {
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

function expectNoSelectedDay() {
  for (const day of screen.getAllByText(/^\d{1,2}$/)) {
    expect(day).not.toHaveStyle(selectedDayStyle);
  }
}

test('all platforms resolve the same implementation', () => {
  for (const platform of ['ios', 'android', 'web', 'native']) {
    expect(existsSync(join(__dirname, `DateInput.${platform}.tsx`))).toBe(
      false,
    );
  }
});

test.each<[string, DateInputProps['presentation']]>([
  ['ios', 'auto'],
  ['android', 'auto'],
  ['ios', undefined],
  ['ios', 'modal'],
])(
  '%s with %s presentation opens the calendar in a titled modal',
  async (platform, presentation) => {
    const user = userEvent.setup();

    jest.replaceProperty(Platform, 'OS', platform as typeof Platform.OS);

    await render(
      <DateInput
        label="Date"
        value="2026-03-08"
        presentation={presentation}
      />,
      { wrapper: OverlayProvider },
    );

    expect(screen.queryByText('March 2026')).toBeNull();

    await user.press(screen.getByRole('button', { name: 'Date: 2026-03-08' }));

    expect(screen.getByRole('header', { name: 'Date' })).toBeOnTheScreen();
    expect(screen.getByText('March 2026')).toBeOnTheScreen();
  },
);

test('modal keeps its title regardless of showPanelLabel', async () => {
  const user = userEvent.setup();

  await render(
    <DateInput
      label="Date"
      showPanelLabel={false}
    />,
    {
      wrapper: OverlayProvider,
    },
  );
  await user.press(screen.getByRole('button', { name: 'Date: No date' }));

  expect(screen.getByRole('header', { name: 'Date' })).toBeOnTheScreen();

  await screen.rerender(
    <DateInput
      label="Date"
      showPanelLabel
    />,
  );

  expect(screen.getByRole('header', { name: 'Date' })).toBeOnTheScreen();
});

test('shows the helper text below the field', async () => {
  await render(
    <DateInput
      label="Date"
      helpText="Hasta 72 horas antes"
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Hasta 72 horas antes')).toBeOnTheScreen();
});

test('opens a localized calendar, shows validation and emits ISO days', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <DateInput
      label="Date"
      value="2026-03-08"
      required
      error="Fecha inválida"
      isFieldDirty
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );

  const trigger = screen.getByRole('button', { name: 'Date: 2026-03-08' });

  expect(screen.getByText('Fecha inválida')).toBeOnTheScreen();
  expect(trigger.props.className).toContain('border-error-700');
  expect(screen.queryByText('March 2026')).toBeNull();

  await user.press(trigger);

  expect(screen.getByText('March 2026')).toBeOnTheScreen();
  expect(screen.getByText('8')).toHaveStyle(selectedDayStyle);
  expect(screen.getByText('9')).not.toHaveStyle(selectedDayStyle);

  await user.press(screen.getByText('9'));

  expect(onChangeText.mock.calls).toEqual([['2026-03-09']]);
  expect(screen.queryByText('March 2026')).toBeNull();
});

test('month navigation crosses years; cancel and reopen reset the month', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <DateInput
      value="2026-12-31"
      onChangeText={onChangeText}
    />,
    {
      wrapper: OverlayProvider,
    },
  );
  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));

  expect(screen.getByText('December 2026')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Next month' }));

  expect(screen.getByText('January 2027')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Previous month' }));

  expect(screen.getByText('December 2026')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Next month' }));
  await user.press(screen.getByRole('button', { name: 'Cancel' }));

  expect(screen.queryByText('January 2027')).toBeNull();
  expect(onChangeText).not.toHaveBeenCalled();

  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));

  expect(screen.getByText('December 2026')).toBeOnTheScreen();
  expect(screen.getByText('31')).toHaveStyle(selectedDayStyle);
});

test('the title jumps across years and months; cancel resets the view', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <DateInput
      allowYearNavigation
      value="2026-12-31"
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );
  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));
  await user.press(
    screen.getByRole('button', { name: 'Change month and year' }),
  );

  expect(screen.getByText('2016 – 2027')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Next years' }));

  expect(screen.getByText('2028 – 2039')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: '2031' }));
  await user.press(screen.getByRole('button', { name: 'Previous year' }));

  expect(screen.getByText('2030')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'March' }));

  expect(screen.getByText('March 2030')).toBeOnTheScreen();

  await user.press(screen.getByText('9'));

  expect(onChangeText.mock.calls).toEqual([['2030-03-09']]);

  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));
  await user.press(
    screen.getByRole('button', { name: 'Change month and year' }),
  );
  await user.press(screen.getByRole('button', { name: 'Cancel' }));
  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));

  expect(screen.getByText('December 2026')).toBeOnTheScreen();
  expect(screen.getByText('31')).toHaveStyle(selectedDayStyle);
});

test('year navigation is opt-in', async () => {
  const user = userEvent.setup();

  await render(<DateInput value="2026-12-31" />, { wrapper: OverlayProvider });
  await user.press(screen.getByRole('button', { name: 'Date: 2026-12-31' }));

  expect(screen.getByText('December 2026')).toBeOnTheScreen();
  expect(
    screen.queryByRole('button', { name: 'Change month and year' }),
  ).toBeNull();
});

test('minDate and maxDate limit days, months, years and today', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <DateInput
      allowYearNavigation
      minDate="2025-11-10"
      maxDate="2026-02-20"
      value="2030-06-01"
      onChangeText={onChangeText}
    />,
    { wrapper: OverlayProvider },
  );
  await user.press(screen.getByRole('button', { name: 'Date: 2030-06-01' }));

  expect(screen.getByText('February 2026')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();

  await user.press(screen.getByText('21'));

  expect(onChangeText).not.toHaveBeenCalled();

  for (let index = 0; index < 3; index++) {
    await user.press(screen.getByRole('button', { name: 'Previous month' }));
  }

  expect(screen.getByText('November 2025')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();

  await user.press(screen.getByText('9'));

  expect(onChangeText).not.toHaveBeenCalled();

  await user.press(
    screen.getByRole('button', { name: 'Change month and year' }),
  );

  expect(screen.getByRole('button', { name: '2024' })).toBeDisabled();
  expect(screen.getByRole('button', { name: '2027' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Previous years' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next years' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: '2026' }));

  expect(screen.getByRole('button', { name: 'March' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next year' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'January' }));
  await user.press(screen.getByText('15'));

  expect(onChangeText.mock.calls).toEqual([['2026-01-15']]);

  await user.press(screen.getByRole('button', { name: 'Date: 2030-06-01' }));

  expect(screen.getByRole('button', { name: 'Today' })).toBeDisabled();
});

test('clear and today emit controlled values; external changes are reflected on reentry', async () => {
  const onChangeText = jest.fn<(value: string) => void>();
  const user = userEvent.setup();
  const today = new Date();

  await render(
    <DateInput
      value="2026-01-31"
      onChangeText={onChangeText}
    />,
    {
      wrapper: OverlayProvider,
    },
  );
  await user.press(screen.getByRole('button', { name: 'Date: 2026-01-31' }));
  await user.press(screen.getByRole('button', { name: 'Clear' }));

  expect(onChangeText.mock.calls).toEqual([['']]);
  expect(screen.queryByText('January 2026')).toBeNull();

  await screen.rerender(
    <DateInput
      value=""
      onChangeText={onChangeText}
    />,
  );
  await user.press(screen.getByRole('button', { name: 'Date: No date' }));

  expect(screen.getByText(monthTitle(today))).toBeOnTheScreen();
  expectNoSelectedDay();

  await user.press(screen.getByRole('button', { name: 'Today' }));

  expect(onChangeText.mock.calls).toEqual([[''], [toDateId(today)]]);

  await screen.rerender(
    <DateInput
      value="2024-02-29"
      onChangeText={onChangeText}
    />,
  );
  await user.press(screen.getByRole('button', { name: 'Date: 2024-02-29' }));

  expect(screen.getByText('February 2024')).toBeOnTheScreen();
  expect(screen.getByText('29')).toHaveStyle(selectedDayStyle);
});

test('invalid values open at today without marking an invalid day', async () => {
  const user = userEvent.setup();
  const today = new Date();

  await render(<DateInput />, { wrapper: OverlayProvider });

  for (const value of ['', 'not-a-date', '2026-02-30', '2026-13-01']) {
    await screen.rerender(<DateInput value={value} />);
    await user.press(
      screen.getByRole('button', { name: `Date: ${value || 'No date'}` }),
    );

    expect(screen.getByText(monthTitle(today))).toBeOnTheScreen();
    expectNoSelectedDay();

    await user.press(screen.getByRole('button', { name: 'Cancel' }));
  }
});

test.each(['disabled', 'isDisabled', 'readonly', 'isReadOnly'])(
  '%s prevents opening and hides an open calendar',
  async (state) => {
    const onChangeText = jest.fn<(value: string) => void>();
    const user = userEvent.setup();
    const today = monthTitle(new Date());

    await render(
      <DateInput
        onChangeText={onChangeText}
        {...{ [state]: true }}
      />,
      { wrapper: OverlayProvider },
    );

    expect(
      screen.getByRole('button', { name: 'Date: No date' }),
    ).toBeDisabled();

    await user.press(screen.getByRole('button', { name: 'Date: No date' }));

    expect(screen.queryByText(today)).toBeNull();

    await screen.rerender(
      <DateInput
        onChangeText={onChangeText}
        {...{ [state]: false }}
      />,
    );
    await user.press(screen.getByRole('button', { name: 'Date: No date' }));

    expect(screen.getByText(today)).toBeOnTheScreen();

    await screen.rerender(
      <DateInput
        onChangeText={onChangeText}
        {...{ [state]: true }}
      />,
    );

    expect(screen.queryByText(today)).toBeNull();
    expect(
      screen.getByRole('button', { name: 'Date: No date' }),
    ).toBeDisabled();
    expect(onChangeText).not.toHaveBeenCalled();
  },
);
