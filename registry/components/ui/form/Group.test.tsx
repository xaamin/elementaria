import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Form, Group, Label } from '@/components/ui/form';

test('Group shows its fields', async () => {
  await render(
    <Group>
      <Label>Nombre</Label>
      <Text>Como aparece en tu identificacion</Text>
    </Group>,
  );

  expect(screen.getByText('Nombre')).toBeOnTheScreen();
  expect(
    screen.getByText('Como aparece en tu identificacion'),
  ).toBeOnTheScreen();
});

test('Group renders its children with the component given in as', async () => {
  await render(
    <Form.Group
      as={Text}
      accessibilityRole="header"
    >
      Datos fiscales
    </Form.Group>,
  );

  expect(
    screen.getByRole('header', { name: 'Datos fiscales' }),
  ).toBeOnTheScreen();
});

test('Label shows non text children as they are', async () => {
  await render(
    <Label>
      <Text accessibilityRole="header">Correo</Text>
    </Label>,
  );

  expect(screen.getByRole('header', { name: 'Correo' })).toBeOnTheScreen();
});
