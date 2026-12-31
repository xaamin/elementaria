import { useState } from 'react';

import { QuantityStepper } from '@/components/ui/quantity-stepper';
import { VStack } from '@/components/ui/vstack';

export function QuantityStepperSizes() {
  const [small, setSmall] = useState(2);
  const [extraSmall, setExtraSmall] = useState(4);

  return (
    <VStack className="items-center gap-4">
      <QuantityStepper
        size="sm"
        value={small}
        onChange={setSmall}
      />
      <QuantityStepper
        size="xs"
        value={extraSmall}
        onChange={setExtraSmall}
      />
    </VStack>
  );
}
