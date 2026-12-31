import { useState } from 'react';

import {
  QuantityStepper,
  type QuantityStepperProps,
} from '@/components/ui/quantity-stepper';

export type QuantityStepperPlaygroundProps = Omit<
  QuantityStepperProps,
  'value' | 'onChange'
>;

/** Stateful preview of the playground: the stepper is fully controlled. */
export function QuantityStepperPlayground(
  props: QuantityStepperPlaygroundProps,
) {
  const [quantity, setQuantity] = useState(1);

  return (
    <QuantityStepper
      {...props}
      value={quantity}
      onChange={setQuantity}
    />
  );
}
