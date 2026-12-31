import { useState } from 'react';

import { HStack } from '@/components/ui/hstack';
import { Switch } from '@/components/ui/switch';

const sizes = ['sm', 'md', 'lg'] as const;

export function SwitchSizes() {
  const [enabled, setEnabled] = useState(true);

  return (
    <HStack className="items-center justify-center gap-6">
      {sizes.map((size) => (
        <Switch
          key={size}
          size={size}
          accessibilityLabel={`Interruptor ${size}`}
          containerClassName="w-auto"
          value={enabled}
          onChange={() => setEnabled((value) => !value)}
        />
      ))}
    </HStack>
  );
}
