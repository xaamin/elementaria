import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import type { TextareaProps } from '@/components/ui/form';
import { Textarea } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type NotesValues = {
  notas: string;
};

const notesRules = {
  notas: ['required', 'min:5'],
};

const NotesForm = ({ onSave }: { onSave: (values: NotesValues) => void }) => {
  const { bind, handleSubmit } = useValidator<NotesValues>(notesRules, {
    notas: '',
  });

  return (
    <VStack>
      <Textarea
        label="Notas"
        {...bind('notas')}
      />
      <Button onPress={handleSubmit(onSave)}>Guardar</Button>
    </VStack>
  );
};

test('the label names the field and the placeholder and helper text are shown', async () => {
  await render(
    <Textarea
      label="Notas"
      placeholder="Escribe una nota"
      helpText="Maximo 500 caracteres"
    />,
  );

  expect(screen.getByText('Notas')).toBeOnTheScreen();
  expect(screen.getByPlaceholderText('Escribe una nota')).toBe(
    screen.getByLabelText('Notas'),
  );
  expect(screen.getByText('Maximo 500 caracteres')).toBeOnTheScreen();
});

test('typing reports the text and a controlled value follows the parent', async () => {
  const onChangeText = jest.fn<NonNullable<TextareaProps['onChangeText']>>();
  const user = userEvent.setup();

  await render(
    <Textarea
      label="Notas"
      value="Hola"
      onChangeText={onChangeText}
    />,
  );

  expect(screen.getByLabelText('Notas')).toHaveDisplayValue('Hola');

  await user.type(screen.getByLabelText('Notas'), '!');

  expect(onChangeText).toHaveBeenCalledWith('Hola!');

  await screen.rerender(
    <Textarea
      label="Notas"
      value="Adios"
      onChangeText={onChangeText}
    />,
  );

  expect(screen.getByLabelText('Notas')).toHaveDisplayValue('Adios');
});

test('a disabled textarea is announced as disabled', async () => {
  await render(
    <Textarea
      label="Notas"
      value="Hola"
      disabled
    />,
  );

  // The disabled primitive hides its field from the accessibility tree.
  expect(
    screen.getByLabelText('Notas', { includeHiddenElements: true }),
  ).toBeDisabled();
});

test('a read-only textarea cannot be edited', async () => {
  const onChangeText = jest.fn<NonNullable<TextareaProps['onChangeText']>>();
  const user = userEvent.setup();

  await render(
    <Textarea
      label="Notas"
      value="Hola"
      readonly
      onChangeText={onChangeText}
    />,
  );

  await user.type(screen.getByLabelText('Notas'), '!');

  expect(onChangeText).not.toHaveBeenCalled();
  expect(screen.getByLabelText('Notas')).toHaveDisplayValue('Hola');
});

test('errors are shown only once the field is dirty', async () => {
  await render(
    <Textarea
      label="Notas"
      error="Requerido"
    />,
  );

  expect(screen.queryByText('Requerido')).toBeNull();

  await screen.rerender(
    <Textarea
      label="Notas"
      error="Requerido"
      isFieldDirty
    />,
  );

  expect(screen.getByRole('alert', { name: 'Requerido' })).toBeOnTheScreen();
});

test('a validator-bound textarea shows its error after submit and clears it once fixed', async () => {
  const onSave = jest.fn<(values: NotesValues) => void>();
  const user = userEvent.setup();

  await render(<NotesForm onSave={onSave} />);

  await user.type(screen.getByLabelText('Notas'), 'Hol', { skipBlur: true });
  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toBeOnTheScreen();

  await user.type(screen.getByLabelText('Notas'), 'a!!');

  expect(screen.queryByRole('alert')).toBeNull();

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSave).toHaveBeenCalledWith({ notas: 'Hola!!' });
});
