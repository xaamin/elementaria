import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

test('native stacks announce web ARIA attributes like React Native props', async () => {
  await render(
    <HStack>
      <VStack
        accessible
        role="checkbox"
        aria-label="Facturar"
        aria-checked
        aria-disabled
      >
        <Text>Facturar</Text>
      </VStack>
      <Box
        accessible
        role="progressbar"
        aria-label="Carga"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={40}
      />
      <Box
        accessible
        accessibilityRole="summary"
        accessibilityLabel="Resumen"
      />
    </HStack>,
  );

  const checkbox = screen.getByRole('checkbox', { name: 'Facturar' });

  expect(checkbox).toBeChecked();
  expect(checkbox).toBeDisabled();
  expect(screen.getByLabelText('Carga')).toHaveAccessibilityValue({
    min: 0,
    max: 100,
    now: 40,
  });
  expect(screen.getByRole('summary', { name: 'Resumen' })).toBeOnTheScreen();
});

test('aria-hidden removes native content from the accessibility tree', async () => {
  await render(
    <VStack>
      <Box aria-hidden>
        <Text>Decorativo</Text>
      </Box>
      <Text>Visible</Text>
    </VStack>,
  );

  expect(screen.queryByText('Decorativo')).toBeNull();
  expect(screen.getByText('Visible')).toBeOnTheScreen();
});
