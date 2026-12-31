import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  within,
} from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

test('compound members render title, image, text, body and footer actions', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Card className="gap-3 p-4">
      <Card.Image
        src="https://example.com/factura.png"
        alt="Vista previa"
      />
      <Card.Title>Factura A-120</Card.Title>
      <Card.Body>
        <Text>Cliente: Ana López</Text>
      </Card.Body>
      <Card.Text>
        <Text>Total</Text>
        <Text>$1,160.00</Text>
      </Card.Text>
      <Card.Footer>
        <Button onPress={onPress}>Descargar</Button>
      </Card.Footer>
    </Card>,
  );

  expect(
    screen.getByRole('header', { name: 'Factura A-120' }),
  ).toBeOnTheScreen();
  expect(screen.getByLabelText('Vista previa')).toBeOnTheScreen();
  expect(screen.getByText('Cliente: Ana López')).toBeOnTheScreen();
  expect(screen.getByText('Total')).toBeOnTheScreen();
  expect(screen.getByText('$1,160.00')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Descargar' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('cards wrapped in a pressable emit presses', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Abrir factura A-120"
      onPress={onPress}
    >
      <Card>
        <Card.Title>Factura A-120</Card.Title>
      </Card>
    </Pressable>,
  );

  const card = screen.getByRole('button', { name: 'Abrir factura A-120' });

  expect(
    within(card).getByRole('header', { name: 'Factura A-120' }),
  ).toBeOnTheScreen();

  await user.press(card);

  expect(onPress).toHaveBeenCalledTimes(1);
});
