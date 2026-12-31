import { useState } from 'react';

import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function QuantityStepperBasic() {
  const [quantity, setQuantity] = useState(1);

  return (
    <VStack className="items-center gap-2">
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
      />
      <Text size="sm">Cantidad: {quantity}</Text>
    </VStack>
  );
}
