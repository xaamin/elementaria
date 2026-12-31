import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Input } from '@/components/ui/form';
import type { ErrorItem } from '@/components/ui/form';

import { Error as FieldError } from './Error';

test.each<[ErrorItem, string[]]>([
  ['Requerido', ['Requerido']],
  [
    ['Primero', 'Segundo'],
    ['Primero', 'Segundo'],
  ],
])('field errors show every message: %j', async (error, messages) => {
  await render(
    <Input
      label="Campo"
      error={error}
      isFieldDirty
    />,
  );

  for (const message of messages) {
    expect(screen.getByRole('alert', { name: message })).toBeOnTheScreen();
  }
});

test.each<ErrorItem | undefined>([undefined, '', false, true])(
  'empty and boolean errors render no feedback: %j',
  async (error) => {
    await render(<FieldError error={error} />);

    expect(screen.toJSON()).toBeNull();
  },
);

test('errors render independently of a form control', async () => {
  await render(<FieldError error={['Primero', 'Segundo']} />);

  expect(screen.getByText('Primero')).toBeOnTheScreen();
  expect(screen.getByText('Segundo')).toBeOnTheScreen();
});

test('object error shapes render their messages', async () => {
  const error: unknown = [{ message: 'Inválido' }];

  await render(
    <Input
      label="Campo"
      error={error as ErrorItem}
      isFieldDirty
    />,
  );

  expect(screen.getByText('Inválido')).toBeOnTheScreen();
});

test('nested error collections render their messages', async () => {
  const error: unknown = { errors: [{ message: 'Rechazado' }] };

  await render(
    <Input
      label="Campo"
      error={error as ErrorItem}
      isFieldDirty
    />,
  );

  expect(screen.getByText('Rechazado')).toBeOnTheScreen();
});
