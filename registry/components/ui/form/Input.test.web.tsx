import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import type { InputTextProps } from '@/components/ui/form';
import { Input } from '@/components/ui/form';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

test('the browser field is named by its label and reports typed text', async () => {
  const onChangeText = jest.fn<NonNullable<InputTextProps['onChangeText']>>();
  const user = userEvent.setup();

  render(
    <Input
      label="Nombre"
      placeholder="Tu nombre"
      value="An"
      onChangeText={onChangeText}
    />,
  );

  const field = screen.getByRole('textbox', { name: 'Nombre' });

  expect(field).toHaveProperty('placeholder', 'Tu nombre');
  expect(field).toHaveProperty('value', 'An');

  await user.type(field, 'a');

  expect(onChangeText).toHaveBeenCalledWith('Ana');
});

test('a required field is announced as required and shows its helper text', () => {
  render(
    <Input
      label="Correo"
      required
      helpText="Usaremos este correo para avisos"
    />,
  );

  expect(
    screen
      .getByRole('textbox', { name: 'Correo' })
      .getAttribute('aria-required'),
  ).toBe('true');
  expect(screen.getByText('Usaremos este correo para avisos')).toBeTruthy();
});

test('password fields switch the browser input type with the toggle', async () => {
  const user = userEvent.setup();

  render(
    <Input
      label="Clave"
      type="password"
      value="secreta"
    />,
  );

  const field = screen.getByLabelText<HTMLInputElement>('Clave');

  expect(field.type).toBe('password');

  await user.click(screen.getByRole('button', { name: 'Show password' }));

  expect(screen.getByLabelText<HTMLInputElement>('Clave').type).toBe('text');

  await user.click(screen.getByRole('button', { name: 'Hide password' }));

  expect(screen.getByLabelText<HTMLInputElement>('Clave').type).toBe(
    'password',
  );
});

test.each<[InputTextProps['type'], string, string | null]>([
  ['number', 'text', 'numeric'],
  ['email', 'email', null],
  ['tel', 'tel', null],
  ['url', 'url', null],
])(
  'type="%s" renders a browser input of type %s with inputmode %s',
  (type, domType, inputMode) => {
    render(
      <Input
        label="Dato"
        type={type}
      />,
    );

    const field = screen.getByLabelText<HTMLInputElement>('Dato');

    expect(field.type).toBe(domType);
    expect(field.getAttribute('inputmode')).toBe(inputMode);
  },
);

test('email fields turn off browser autocapitalization and suggest emails', () => {
  render(
    <Input
      label="Correo"
      type="email"
    />,
  );

  const field = screen.getByLabelText<HTMLInputElement>('Correo');

  expect(field.getAttribute('autocapitalize')).toBe('none');
  expect(field.getAttribute('autocomplete')).toBe('email');
});

test('the keyboard chosen by the caller wins over the one of the type', () => {
  render(
    <>
      <Input
        label="Importe"
        type="number"
        keyboardType="decimal-pad"
      />
      <Input
        label="Usuario"
        type="email"
        inputMode="text"
      />
      <Input
        label="Clave"
        type="email"
        autoComplete="username"
      />
    </>,
  );

  const amount = screen.getByLabelText<HTMLInputElement>('Importe');
  const user = screen.getByLabelText<HTMLInputElement>('Usuario');
  const key = screen.getByLabelText<HTMLInputElement>('Clave');

  expect(amount.getAttribute('inputmode')).toBe('decimal');
  expect(user.getAttribute('type')).toBe('text');
  expect(user.getAttribute('inputmode')).toBe('text');
  expect(key.getAttribute('type')).toBe('email');
  expect(key.getAttribute('autocomplete')).toBe('username');
});

test.each<Partial<InputTextProps>>([{ isDisabled: true }, { disabled: true }])(
  'disabled browser fields ignore typing: %j',
  async (props) => {
    const onChangeText = jest.fn<NonNullable<InputTextProps['onChangeText']>>();
    const user = userEvent.setup();

    render(
      <Input
        label="Nombre"
        value="Ana"
        onChangeText={onChangeText}
        {...props}
      />,
    );

    const field = screen.getByLabelText<HTMLInputElement>('Nombre');

    expect(field.disabled).toBe(true);

    await user.type(field, 'x');

    expect(onChangeText).not.toHaveBeenCalled();
  },
);

test.each<Partial<InputTextProps>>([{ isReadOnly: true }, { readonly: true }])(
  'read-only browser fields ignore typing: %j',
  async (props) => {
    const onChangeText = jest.fn<NonNullable<InputTextProps['onChangeText']>>();
    const user = userEvent.setup();

    render(
      <Input
        label="Nombre"
        value="Ana"
        onChangeText={onChangeText}
        {...props}
      />,
    );

    const field = screen.getByLabelText<HTMLInputElement>('Nombre');

    expect(field.readOnly).toBe(true);

    await user.type(field, 'x');

    expect(onChangeText).not.toHaveBeenCalled();
  },
);

test('a dirty error is announced in the browser', async () => {
  render(
    <Input
      label="Correo"
      error="Correo invalido"
      isFieldDirty
    />,
  );

  expect(screen.getByRole('alert')).toHaveProperty(
    'textContent',
    'Correo invalido',
  );
  expect(screen.getByLabelText('Correo').getAttribute('aria-invalid')).toBe(
    'true',
  );
});
