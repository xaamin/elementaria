import { useState } from 'react';

import { HStack } from '@/components/ui/hstack';
import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const price = 35.5;

export function QuantityStepperCart() {
  const [quantity, setQuantity] = useState(2);

  return (
    <VStack className="w-full max-w-sm gap-2">
      <HStack className="items-center justify-between gap-4">
        <VStack>
          <Text bold>Cuaderno profesional</Text>
          <Text size="sm">${price.toFixed(2)} c/u</Text>
        </VStack>
        <QuantityStepper
          size="xs"
          value={quantity}
          onChange={setQuantity}
        />
      </HStack>
      <Text className="text-right">
        Subtotal: ${(price * quantity).toFixed(2)}
      </Text>
    </VStack>
  );
}
