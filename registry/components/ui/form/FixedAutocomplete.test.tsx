import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import type {
  AutocompleteSuggestion,
  FixedAutocompleteProps,
} from '@/components/ui/form';
import { FixedAutocomplete } from '@/components/ui/form/FixedAutocomplete';

const suggestions: AutocompleteSuggestion[] = [
  { value: 'MX', label: 'Mexico', description: 'America del Norte' },
  { value: 'AR', label: 'Argentina' },
  { value: 'ES', label: 'Espana' },
];

// The input primitive persists key events, as React Native events allow.
const keyPress = (key: string) => ({
  nativeEvent: { key },
  persist: () => {},
  preventDefault: () => {},
});

beforeEach(() => {
  // The component logs the measured position of its field on mount.
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('the label and default placeholder are shown and suggestions stay closed', async () => {
  await render(
    <FixedAutocomplete
      label="Pais"
      suggestions={suggestions}
    />,
  );

  expect(screen.getByText('Pais')).toBeOnTheScreen();
  expect(screen.getByPlaceholderText('Type to search...')).toHaveDisplayValue(
    '',
  );
  expect(screen.queryByText('Mexico')).toBeNull();
});

test('the label names the field', async () => {
  await render(
    <FixedAutocomplete
      label="Pais"
      suggestions={suggestions}
    />,
  );

  expect(screen.getByLabelText('Pais')).toBeOnTheScreen();
});

test('focusing the field lists the first suggestions with their descriptions', async () => {
  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
      maxSuggestions={2}
    />,
  );

  await fireEvent(screen.getByPlaceholderText('Buscar pais'), 'focus');

  expect(screen.getByText('Mexico')).toBeOnTheScreen();
  expect(screen.getByText('America del Norte')).toBeOnTheScreen();
  expect(screen.getByText('Argentina')).toBeOnTheScreen();
  expect(screen.queryByText('Espana')).toBeNull();
});

test('typing filters suggestions by label or value and reports the text', async () => {
  const onValueChange =
    jest.fn<NonNullable<FixedAutocompleteProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
      onValueChange={onValueChange}
    />,
  );

  await user.type(screen.getByPlaceholderText('Buscar pais'), 'arg', {
    skipBlur: true,
  });

  expect(onValueChange).toHaveBeenLastCalledWith('arg');
  expect(screen.getByText('Argentina')).toBeOnTheScreen();
  expect(screen.queryByText('Mexico')).toBeNull();

  await user.clear(screen.getByPlaceholderText('Buscar pais'));
  await user.type(screen.getByPlaceholderText('Buscar pais'), 'es', {
    skipBlur: true,
  });

  expect(screen.getByText('Espana')).toBeOnTheScreen();
  expect(screen.queryByText('Argentina')).toBeNull();
});

test('text without matches shows the empty message', async () => {
  const user = userEvent.setup();

  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
    />,
  );

  await user.type(screen.getByPlaceholderText('Buscar pais'), 'zz', {
    skipBlur: true,
  });

  expect(screen.getByText('No results')).toBeOnTheScreen();
});

test('choosing a suggestion shows its label, reports its value and closes the list', async () => {
  const onValueChange =
    jest.fn<NonNullable<FixedAutocompleteProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
      onValueChange={onValueChange}
    />,
  );

  await user.type(screen.getByPlaceholderText('Buscar pais'), 'mex', {
    skipBlur: true,
  });
  await user.press(screen.getByText('Mexico'));

  expect(onValueChange).toHaveBeenLastCalledWith('MX', suggestions[0]);
  expect(screen.getByPlaceholderText('Buscar pais')).toHaveDisplayValue(
    'Mexico',
  );
  expect(screen.queryByText('America del Norte')).toBeNull();
});

test('arrow keys and Enter choose the highlighted suggestion', async () => {
  const onValueChange =
    jest.fn<NonNullable<FixedAutocompleteProps['onValueChange']>>();

  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
      onValueChange={onValueChange}
    />,
  );

  const field = screen.getByPlaceholderText('Buscar pais');

  await fireEvent(field, 'focus');
  await fireEvent(field, 'keyPress', keyPress('ArrowDown'));
  await fireEvent(field, 'keyPress', keyPress('ArrowDown'));
  await fireEvent(field, 'keyPress', keyPress('Enter'));

  expect(onValueChange).toHaveBeenLastCalledWith('AR', suggestions[1]);
  expect(field).toHaveDisplayValue('Argentina');
  expect(screen.queryByText('Mexico')).toBeNull();
});

test('Escape closes the suggestions', async () => {
  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      suggestions={suggestions}
    />,
  );

  const field = screen.getByPlaceholderText('Buscar pais');

  await fireEvent(field, 'focus');

  expect(screen.getByText('Mexico')).toBeOnTheScreen();

  await fireEvent(field, 'keyPress', keyPress('Escape'));

  expect(screen.queryByText('Mexico')).toBeNull();
});

test('the initial value is shown in the field', async () => {
  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      value="Mexico"
      suggestions={suggestions}
    />,
  );

  expect(screen.getByPlaceholderText('Buscar pais')).toHaveDisplayValue(
    'Mexico',
  );
});

test('the clear action empties the field and reports an empty value', async () => {
  const onValueChange =
    jest.fn<NonNullable<FixedAutocompleteProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <FixedAutocomplete
      placeholder="Buscar pais"
      value="Mexico"
      suggestions={suggestions}
      onValueChange={onValueChange}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Clear' }));

  expect(onValueChange).toHaveBeenCalledWith('');
  expect(screen.getByPlaceholderText('Buscar pais')).toHaveDisplayValue('');
});
