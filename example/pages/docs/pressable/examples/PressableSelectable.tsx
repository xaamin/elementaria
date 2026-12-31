import { useState } from 'react';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const plans = [
  { id: 'basic', name: 'Basico', price: '$199 al mes' },
  { id: 'pro', name: 'Profesional', price: '$499 al mes' },
];

export function PressableSelectable() {
  const [selected, setSelected] = useState('basic');

  return (
    <VStack
      role="radiogroup"
      className="w-64 gap-2"
    >
      {plans.map((plan) => {
        const checked = plan.id === selected;

        return (
          <Pressable
            key={plan.id}
            accessibilityRole="radio"
            accessibilityState={{ checked }}
            accessibilityLabel={plan.name}
            className={
              checked
                ? 'rounded-lg border-2 border-primary-600 p-3'
                : 'rounded-lg border-2 border-outline-200 p-3'
            }
            onPress={() => setSelected(plan.id)}
          >
            <Text bold>{plan.name}</Text>
            <Text size="sm">{plan.price}</Text>
          </Pressable>
        );
      })}
    </VStack>
  );
}
