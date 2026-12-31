import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Text } from '@/components/ui/text';

test('renders its content with presentation flags', async () => {
  await render(
    <Text
      size="sm"
      bold
      italic
      underline
      isTruncated
    >
      Total: $1,160.00
    </Text>,
  );

  expect(screen.getByText('Total: $1,160.00')).toBeOnTheScreen();
});

test('nested text is read as a single string', async () => {
  await render(
    <Text>
      Folio <Text bold>A-120</Text>
    </Text>,
  );

  expect(screen.getByText('Folio A-120')).toBeOnTheScreen();
});

test('pressable text emits presses', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Text
      role="link"
      onPress={onPress}
    >
      Ver detalle
    </Text>,
  );

  await user.press(screen.getByRole('link', { name: 'Ver detalle' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});
