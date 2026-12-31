import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { StickyFooter } from '@/components/ui/sticky-footer';

test('renders its actions and they remain pressable', async () => {
  const onCancel = jest.fn();
  const onSave = jest.fn();
  const user = userEvent.setup();

  await render(
    <StickyFooter className="justify-end">
      <Button
        variant="secondary"
        onPress={onCancel}
      >
        Cancelar
      </Button>
      <Button onPress={onSave}>Guardar</Button>
    </StickyFooter>,
  );

  await user.press(screen.getByRole('button', { name: 'Guardar' }));
  await user.press(screen.getByRole('button', { name: 'Cancelar' }));

  expect(onSave).toHaveBeenCalledTimes(1);
  expect(onCancel).toHaveBeenCalledTimes(1);
});

test.each(['xs', 'xl'])(
  'space %s keeps the actions visible and pressable',
  async (space) => {
    const onSave = jest.fn();
    const user = userEvent.setup();

    await render(
      <StickyFooter space={space}>
        <Button onPress={onSave}>Guardar</Button>
      </StickyFooter>,
    );

    await user.press(screen.getByRole('button', { name: 'Guardar' }));

    expect(onSave).toHaveBeenCalledTimes(1);
  },
);
