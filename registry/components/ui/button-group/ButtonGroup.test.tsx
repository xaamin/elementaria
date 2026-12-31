import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';

test('renders each button and presses the one the user chooses', async () => {
  const onPrevious = jest.fn();
  const onNext = jest.fn();
  const user = userEvent.setup();
  const showExtra = false;

  await render(
    <ButtonGroup>
      <Button
        variant="light"
        onPress={onPrevious}
      >
        Anterior
      </Button>
      {showExtra && <Button>Extra</Button>}
      <Button
        variant="light"
        onPress={onNext}
      >
        Siguiente
      </Button>
    </ButtonGroup>,
  );

  expect(screen.getAllByRole('button')).toHaveLength(2);

  await user.press(screen.getByRole('button', { name: 'Siguiente' }));

  expect(onNext).toHaveBeenCalledTimes(1);
  expect(onPrevious).not.toHaveBeenCalled();

  await user.press(screen.getByRole('button', { name: 'Anterior' }));

  expect(onPrevious).toHaveBeenCalledTimes(1);
});

test('keeps disabled buttons blocked inside the group', async () => {
  const onSave = jest.fn();
  const user = userEvent.setup();

  await render(
    <ButtonGroup>
      <Button
        disabled
        onPress={onSave}
      >
        Guardar
      </Button>
      <Button>Cancelar</Button>
    </ButtonGroup>,
  );

  expect(screen.getByRole('button', { name: 'Guardar' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSave).not.toHaveBeenCalled();
});
