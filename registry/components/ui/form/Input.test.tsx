import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/form';
import type { InputTextProps } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type ContactValues = {
  correo: string;
};

const contactRules = {
  correo: ['required', 'email'],
};

const ContactForm = ({
  onSave,
}: {
  onSave: (values: ContactValues) => void;
}) => {
  const { bind, handleSubmit } = useValidator<ContactValues>(contactRules, {
    correo: '',
  });

  return (
    <VStack>
      <Input
        label="Correo"
        placeholder="nombre@dominio.com"
        {...bind('correo')}
      />
      <Button onPress={handleSubmit(onSave)}>Save</Button>
    </VStack>
  );
};

test('the label names the field and the placeholder is shown while empty', async () => {
  await render(
    <Input
      label="Nombre"
      placeholder="Tu nombre"
    />,
  );

  expect(screen.getByText('Nombre')).toBeOnTheScreen();
  expect(screen.getByLabelText('Nombre')).toHaveDisplayValue('');
  expect(screen.getByPlaceholderText('Tu nombre')).toBe(
    screen.getByLabelText('Nombre'),
  );
});

test('an explicit accessibility label takes precedence over the visible label', async () => {
  await render(
    <Input
      label="Nombre"
      accessibilityLabel="Nombre completo"
    />,
  );

  expect(screen.getByText('Nombre')).toBeOnTheScreen();
  expect(screen.getByLabelText('Nombre completo')).toBeOnTheScreen();
  expect(screen.queryByLabelText('Nombre')).toBeNull();
});

test('typing reports each keystroke while the parent owns the value', async () => {
  const onChangeText = jest.fn<NonNullable<InputTextProps['onChangeText']>>();
  const user = userEvent.setup();

  await render(
    <Input
      label="Codigo postal"
      onChangeText={onChangeText}
    />,
  );

  await user.type(screen.getByLabelText('Codigo postal'), '01');

  // Without a value the field stays controlled as '', so each keystroke is
  // reported on its own and nothing is kept locally.
  expect(onChangeText).toHaveBeenNthCalledWith(1, '0');
  expect(onChangeText).toHaveBeenNthCalledWith(2, '1');
  expect(screen.getByLabelText('Codigo postal')).toHaveDisplayValue('');
});

test('a controlled value is shown and follows the parent on rerender', async () => {
  await render(
    <Input
      label="Nombre"
      value="Ana"
    />,
  );

  expect(screen.getByLabelText('Nombre')).toHaveDisplayValue('Ana');

  await screen.rerender(
    <Input
      label="Nombre"
      value="Luis"
    />,
  );

  expect(screen.getByLabelText('Nombre')).toHaveDisplayValue('Luis');

  await screen.rerender(
    <Input
      label="Nombre"
      value={undefined}
    />,
  );

  expect(screen.getByLabelText('Nombre')).toHaveDisplayValue('');
});

test.each<Partial<InputTextProps>>([{ isDisabled: true }, { disabled: true }])(
  'disabled fields are announced as disabled: %j',
  async (props) => {
    await render(
      <Input
        label="Nombre"
        value="Ana"
        {...props}
      />,
    );

    // The disabled primitive hides its field from the accessibility tree.
    const field = screen.getByLabelText('Nombre', {
      includeHiddenElements: true,
    });

    expect(field).toBeDisabled();
    expect(field).toHaveDisplayValue('Ana');
  },
);

test.each<Partial<InputTextProps>>([{ isReadOnly: true }, { readonly: true }])(
  'read-only fields ask the native input not to edit: %j',
  async (props) => {
    await render(
      <Input
        label="Nombre"
        value="Ana"
        {...props}
      />,
    );

    // Jest's TextInput mock does not enforce readOnly, so the platform contract
    // is the readOnly flag received by the native field.
    expect(screen.getByLabelText('Nombre')).toHaveProp('readOnly', true);
    expect(screen.getByLabelText('Nombre')).toHaveDisplayValue('Ana');
  },
);

test('editable fields are not read-only', async () => {
  await render(
    <Input
      label="Nombre"
      value="Ana"
    />,
  );

  expect(screen.getByLabelText('Nombre')).not.toHaveProp('readOnly', true);
  expect(screen.getByLabelText('Nombre')).toBeEnabled();
});

test('errors are shown only once the field is dirty', async () => {
  await render(
    <Input
      label="Correo"
      error="Correo invalido"
    />,
  );

  expect(screen.queryByText('Correo invalido')).toBeNull();
  expect(screen.getByLabelText('Correo')).not.toHaveProp('aria-invalid', true);

  await screen.rerender(
    <Input
      label="Correo"
      error="Correo invalido"
      isFieldDirty
    />,
  );

  expect(
    screen.getByRole('alert', { name: 'Correo invalido' }),
  ).toBeOnTheScreen();
  expect(screen.getByLabelText('Correo')).toHaveProp('aria-invalid', true);
});

test('isInvalid marks the field invalid without a message', async () => {
  await render(
    <Input
      label="Correo"
      isInvalid
    />,
  );

  expect(screen.getByLabelText('Correo')).toHaveProp('aria-invalid', true);
  expect(screen.queryByRole('alert')).toBeNull();
});

test('password fields hide the text until the toggle reveals it', async () => {
  const user = userEvent.setup();

  await render(
    <Input
      label="Clave"
      type="password"
      value="secreta"
    />,
  );

  expect(screen.getByLabelText('Clave')).toHaveProp('secureTextEntry', true);

  await user.press(screen.getByRole('button', { name: 'Show password' }));

  expect(screen.getByLabelText('Clave')).toHaveProp('secureTextEntry', false);
  expect(screen.getByLabelText('Clave')).toHaveDisplayValue('secreta');

  await user.press(screen.getByRole('button', { name: 'Hide password' }));

  expect(screen.getByLabelText('Clave')).toHaveProp('secureTextEntry', true);
});

test('the password toggle is exposed to accessibility', async () => {
  await render(
    <Input
      label="Clave"
      type="password"
      value="secreta"
    />,
  );

  expect(
    screen.getByRole('button', { name: 'Show password' }),
  ).toBeOnTheScreen();
});

test('non password fields have no visibility toggle', async () => {
  await render(
    <Input
      label="Nombre"
      value="Ana"
    />,
  );

  expect(screen.getByLabelText('Nombre')).toHaveProp('secureTextEntry', false);
  expect(screen.queryByRole('button', { name: 'Show password' })).toBeNull();
});

test('a validator-bound field shows its error after submit and clears it once fixed', async () => {
  const onSave = jest.fn<(values: ContactValues) => void>();
  const user = userEvent.setup();

  await render(<ContactForm onSave={onSave} />);

  await user.type(screen.getByLabelText('Correo'), 'ana', { skipBlur: true });

  expect(screen.getByLabelText('Correo')).toHaveDisplayValue('ana');
  expect(screen.queryByRole('alert')).toBeNull();

  await user.press(screen.getByRole('button', { name: 'Save' }));

  expect(onSave).not.toHaveBeenCalled();
  expect(
    screen.getByRole('alert', {
      name: 'El campo correo no es un correo válido.',
    }),
  ).toBeOnTheScreen();
  expect(screen.getByLabelText('Correo')).toHaveProp('aria-invalid', true);

  await user.type(screen.getByLabelText('Correo'), '@correo.mx');

  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByLabelText('Correo')).not.toHaveProp('aria-invalid', true);

  await user.press(screen.getByRole('button', { name: 'Save' }));

  expect(onSave).toHaveBeenCalledWith({ correo: 'ana@correo.mx' });
});

test('a validator-bound field shows its error when the user leaves it', async () => {
  const user = userEvent.setup();

  await render(<ContactForm onSave={jest.fn()} />);

  await user.type(screen.getByLabelText('Correo'), 'ana', { skipBlur: true });

  expect(screen.queryByRole('alert')).toBeNull();

  await user.type(screen.getByLabelText('Correo'), '');

  expect(
    screen.getByRole('alert', {
      name: 'El campo correo no es un correo válido.',
    }),
  ).toBeOnTheScreen();
});
