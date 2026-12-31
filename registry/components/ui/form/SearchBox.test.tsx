import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import type { SearchBoxProps } from '@/components/ui/form';
import { SearchBox } from '@/components/ui/form/SearchBox';
import { Text } from '@/components/ui/text';

// The input primitive persists key events, as React Native events allow.
const keyPress = (key: string) => ({ nativeEvent: { key }, persist: () => {} });

test('the label and placeholder are shown and typed text is kept locally', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      label="Search"
      placeholder="Folio o cliente"
      onSearch={onSearch}
    />,
  );

  expect(screen.getByText('Search')).toBeOnTheScreen();

  await user.type(screen.getByPlaceholderText('Folio o cliente'), 'A-12');

  expect(screen.getByPlaceholderText('Folio o cliente')).toHaveDisplayValue(
    'A-12',
  );
  // Typing alone does not search.
  expect(onSearch).not.toHaveBeenCalled();
});

test('the label names the search field', async () => {
  await render(
    <SearchBox
      label="Folio"
      onSearch={jest.fn()}
    />,
  );

  expect(screen.getByLabelText('Folio')).toBeOnTheScreen();
});

test('pressing Enter searches the typed text', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      onSearch={onSearch}
    />,
  );

  const field = screen.getByPlaceholderText('Folio o cliente');

  await user.type(field, 'A-12');
  await fireEvent(field, 'keyPress', keyPress('Enter'));

  expect(onSearch).toHaveBeenCalledTimes(1);
  expect(onSearch).toHaveBeenCalledWith('A-12');
});

test('other keys do not search', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      onSearch={onSearch}
    />,
  );

  await fireEvent(
    screen.getByPlaceholderText('Folio o cliente'),
    'keyPress',
    keyPress('a'),
  );

  expect(onSearch).not.toHaveBeenCalled();
});

test('Enter does not search while the field has an error', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      error="Folio invalido"
      isFieldDirty
      onSearch={onSearch}
    />,
  );

  expect(
    screen.getByRole('alert', { name: 'Folio invalido' }),
  ).toBeOnTheScreen();

  const field = screen.getByPlaceholderText('Folio o cliente');

  await user.type(field, 'A-12');
  await fireEvent(field, 'keyPress', keyPress('Enter'));

  expect(onSearch).not.toHaveBeenCalled();
});

test('errors are shown only once the field is dirty', async () => {
  await render(
    <SearchBox
      placeholder="Folio o cliente"
      error="Folio invalido"
      onSearch={jest.fn()}
    />,
  );

  expect(screen.queryByText('Folio invalido')).toBeNull();
});

test('a controlled value is shown and searched, and typing reports the text', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const onChangeText = jest.fn<NonNullable<SearchBoxProps['onChangeText']>>();
  const onKeyPress = jest.fn<NonNullable<SearchBoxProps['onKeyPress']>>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      value="A-12"
      onChangeText={onChangeText}
      onKeyPress={onKeyPress}
      onSearch={onSearch}
    />,
  );

  const field = screen.getByPlaceholderText('Folio o cliente');

  expect(field).toHaveDisplayValue('A-12');

  await user.type(field, '3');

  expect(onChangeText).toHaveBeenLastCalledWith('A-123');

  await fireEvent(field, 'keyPress', keyPress('Enter'));

  expect(onKeyPress).toHaveBeenCalled();
  expect(onSearch).toHaveBeenCalledWith('A-12');
});

test('the clear action reports the empty text to the parent', async () => {
  const onChangeText = jest.fn<NonNullable<SearchBoxProps['onChangeText']>>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      value="A-12"
      onChangeText={onChangeText}
      onSearch={jest.fn()}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Clear' }));

  expect(onChangeText).toHaveBeenCalledWith('');
});

test('the helper text and extra content are shown', async () => {
  await render(
    <SearchBox
      placeholder="Folio o cliente"
      helpText="Busca por folio o RFC"
      onSearch={jest.fn()}
    >
      <Text>Filtros</Text>
    </SearchBox>,
  );

  expect(screen.getByText('Busca por folio o RFC')).toBeOnTheScreen();
  expect(screen.getByText('Filtros')).toBeOnTheScreen();
});

test('a disabled search box is announced as disabled', async () => {
  await render(
    <SearchBox
      placeholder="Folio o cliente"
      isDisabled
      onSearch={jest.fn()}
    />,
  );

  // The disabled primitive hides its field from the accessibility tree.
  expect(
    screen.getByPlaceholderText('Folio o cliente', {
      includeHiddenElements: true,
    }),
  ).toBeDisabled();
});

test('the search action searches the current text', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      onSearch={onSearch}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Search' }));

  expect(onSearch).toHaveBeenCalledWith('');
});

test('the clear action empties the text without searching', async () => {
  const onSearch = jest.fn<SearchBoxProps['onSearch']>();
  const user = userEvent.setup();

  await render(
    <SearchBox
      placeholder="Folio o cliente"
      onSearch={onSearch}
    />,
  );

  await user.type(screen.getByPlaceholderText('Folio o cliente'), 'A-12');
  await user.press(screen.getByRole('button', { name: 'Clear' }));

  expect(screen.getByPlaceholderText('Folio o cliente')).toHaveDisplayValue('');
  expect(onSearch).not.toHaveBeenCalled();
});
