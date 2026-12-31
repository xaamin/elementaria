import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import { Editable } from '@/components/ui/editable';

test('pressing the label edits the value and saving emits the new text', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Razon social"
      value="ACME"
      onSave={onSave}
    />,
  );

  expect(screen.queryByDisplayValue('ACME')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Razon social' }));
  await user.clear(screen.getByDisplayValue('ACME'));
  await user.type(screen.getByPlaceholderText('Enter a value...'), 'Begrande');
  await user.press(screen.getByRole('button', { name: 'Save' }));

  expect(onSave).toHaveBeenCalledTimes(1);
  expect(onSave).toHaveBeenCalledWith('Begrande');
  expect(screen.getByText('Razon social')).toBeOnTheScreen();
  expect(screen.queryByDisplayValue('Begrande')).not.toBeOnTheScreen();
});

test('cancelling discards the typed text without saving', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Razon social"
      value="ACME"
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Razon social' }));
  await user.type(screen.getByDisplayValue('ACME'), ' SA');
  await user.press(screen.getByRole('button', { name: 'Cancel' }));

  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByText('Razon social')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Razon social' }));

  expect(screen.getByDisplayValue('ACME')).toBeOnTheScreen();
});

test('Enter saves and Escape cancels from the keyboard', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Codigo"
      value="A1"
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Codigo' }));
  await user.type(screen.getByDisplayValue('A1'), '2{Enter}');

  expect(onSave).toHaveBeenCalledWith('A12');
  expect(screen.queryByDisplayValue('A12')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Codigo' }));
  await user.type(screen.getByDisplayValue('A12'), '3');
  // userEvent has no Escape key; the input primitive persists key events.
  await fireEvent(screen.getByDisplayValue('A123'), 'keyPress', {
    nativeEvent: { key: 'Escape' },
    persist: () => undefined,
  });

  expect(onSave).toHaveBeenCalledTimes(1);
  expect(screen.queryByDisplayValue('A123')).not.toBeOnTheScreen();
  expect(screen.getByText('Codigo')).toBeOnTheScreen();
});

test('a required field shows its error and blocks saving while empty', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Nombre"
      value="Ana"
      required
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Nombre' }));
  await user.clear(screen.getByDisplayValue('Ana'));

  expect(await screen.findByText('This field is required')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Save' }));

  expect(onSave).not.toHaveBeenCalled();
});

test('an empty required value cannot be saved without typing', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Alias"
      required
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Alias' }));

  expect(await screen.findByText('This field is required')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Save' }));
  await user.type(screen.getByPlaceholderText('Enter a value...'), '{Enter}');

  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByPlaceholderText('Enter a value...')).toBeOnTheScreen();
});

test('cancelling an empty value leaves the field empty', async () => {
  const user = userEvent.setup();

  await render(
    <Editable
      label="Nota"
      onSave={jest.fn()}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Nota' }));
  await user.type(screen.getByPlaceholderText('Enter a value...'), 'x');
  await user.press(screen.getByRole('button', { name: 'Cancel' }));
  await user.press(screen.getByRole('button', { name: 'Nota' }));

  expect(screen.getByPlaceholderText('Enter a value...')).toHaveDisplayValue(
    '',
  );
});

test('a custom validation message blocks saving until the text is valid', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Codigo postal"
      value="0"
      validate={(value) => {
        if (value.length !== 5) {
          return 'Debe tener 5 digitos';
        }
      }}
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Codigo postal' }));
  await user.type(screen.getByDisplayValue('0'), '1');

  expect(await screen.findByText('Debe tener 5 digitos')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();

  await user.type(screen.getByDisplayValue('01'), '000');

  expect(screen.queryByText('Debe tener 5 digitos')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Save' }));

  expect(onSave).toHaveBeenCalledWith('01000');
});

test('without a label it shows the placeholder to start editing', async () => {
  const user = userEvent.setup();

  await render(
    <Editable
      label=""
      placeholder="Agregar nota"
      onSave={jest.fn()}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Agregar nota' }));

  expect(screen.getByPlaceholderText('Agregar nota')).toBeOnTheScreen();
});

test('with the keyboard there are no buttons and the return key saves', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Nombre"
      value="Enero"
      actions="keyboard"
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Nombre' }));

  expect(screen.queryByRole('button', { name: 'Save' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull();

  await user.type(screen.getByDisplayValue('Enero'), ' 2027', {
    submitEditing: true,
  });

  // Saved once, although leaving the field afterwards blurs it too
  expect(onSave).toHaveBeenCalledTimes(1);
  expect(onSave).toHaveBeenCalledWith('Enero 2027');
  expect(screen.queryByDisplayValue('Enero 2027')).not.toBeOnTheScreen();
});

test('with the keyboard leaving the field saves a valid value and drops an invalid one', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Nombre"
      value="Enero"
      actions="keyboard"
      validate={(value) => (value.length > 8 ? 'Too long' : undefined)}
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Nombre' }));
  // Typing ends by leaving the field
  await user.type(screen.getByDisplayValue('Enero'), ' 27');

  expect(onSave).toHaveBeenCalledWith('Enero 27');

  await user.press(screen.getByRole('button', { name: 'Nombre' }));
  await user.type(screen.getByDisplayValue('Enero 27'), ' y febrero');

  expect(onSave).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('Too long')).not.toBeOnTheScreen();
  expect(screen.getByText('Nombre')).toBeOnTheScreen();
});

test('with the keyboard Escape cancels without saving on the blur that follows', async () => {
  const onSave = jest.fn<(value: string) => void>();
  const user = userEvent.setup();

  await render(
    <Editable
      label="Nombre"
      value="Enero"
      actions="keyboard"
      onSave={onSave}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Nombre' }));

  const campo = screen.getByDisplayValue('Enero');

  await fireEvent.changeText(campo, 'Marzo');
  // userEvent has no Escape key; the input primitive persists key events.
  await fireEvent(campo, 'keyPress', {
    nativeEvent: { key: 'Escape' },
    persist: () => undefined,
  });
  await fireEvent(campo, 'blur');

  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByText('Nombre')).toBeOnTheScreen();
});
