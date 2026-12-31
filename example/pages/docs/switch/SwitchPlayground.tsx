import { useState } from 'react';

import { Switch } from '@/components/ui/switch';
import type { SwitchProps } from '@/components/ui/switch';

export type SwitchPlaygroundProps = Omit<SwitchProps, 'value' | 'onChange'>;

export function SwitchPlayground(props: SwitchPlaygroundProps) {
  const [enabled, setEnabled] = useState(false);

  return (
    <Switch
      {...props}
      containerClassName="w-auto"
      value={enabled}
      onChange={() => setEnabled((value) => !value)}
    />
  );
}
