import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

function Relations() {
  const [open, setOpen] = useState<string[]>([]);
  const [count, setCount] = useState(0);

  return (
    <>
      <Button onPress={() => setOpen(['relations'])}>Abrir relaciones</Button>

      <Accordion
        type="multiple"
        value={open}
        onValueChange={setOpen}
      >
        <Accordion.Item value="relations">
          <Accordion.Header>
            <Accordion.Trigger>Relaciones</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            <Text>{`Elementos: ${count}`}</Text>
            <Button onPress={() => setCount((value) => value + 1)}>
              Agregar
            </Button>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </>
  );
}

test('collapsed content is hidden and keeps its state between expansions', async () => {
  const user = userEvent.setup();

  render(<Relations />);

  const trigger = screen.getByRole('button', { name: 'Relaciones' });

  expect(trigger.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByRole('button', { name: 'Agregar' })).toBeNull();

  await user.click(trigger);

  expect(trigger.getAttribute('aria-expanded')).toBe('true');

  await user.click(screen.getByRole('button', { name: 'Agregar' }));

  expect(screen.getByText('Elementos: 1')).toBeTruthy();

  await user.click(trigger);

  expect(screen.queryByRole('button', { name: 'Agregar' })).toBeNull();

  await user.click(trigger);

  expect(screen.getByRole('button', { name: 'Agregar' })).toBeTruthy();
  expect(screen.getByText('Elementos: 1')).toBeTruthy();
});

test('a controlled value opens the section and its content is interactive', async () => {
  const user = userEvent.setup();

  render(<Relations />);

  await user.click(screen.getByRole('button', { name: 'Abrir relaciones' }));

  expect(
    screen
      .getByRole('button', { name: 'Relaciones' })
      .getAttribute('aria-expanded'),
  ).toBe('true');

  await user.click(screen.getByRole('button', { name: 'Agregar' }));

  expect(screen.getByText('Elementos: 1')).toBeTruthy();
});
