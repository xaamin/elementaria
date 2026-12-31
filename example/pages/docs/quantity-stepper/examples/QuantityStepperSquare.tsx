import { useState } from 'react';

import { QuantityStepper } from '@/components/ui/quantity-stepper';

export function QuantityStepperSquare() {
  const [quantity, setQuantity] = useState(10);

  return (
    <QuantityStepper
      size="sm"
      rounded={false}
      buttonClassName="rounded-md"
      value={quantity}
      onChange={setQuantity}
    />
  );
}
