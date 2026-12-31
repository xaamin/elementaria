import { useState } from 'react';

import { Switch } from '@/components/ui/switch';
import { VStack } from '@/components/ui/vstack';

export function SwitchLabelPosition() {
  const [dark, setDark] = useState(false);

  const [compact, setCompact] = useState(true);

  return (
    <VStack className="gap-3">
      <Switch
        label="Modo oscuro"
        containerClassName="w-auto"
        value={dark}
        onChange={() => setDark((value) => !value)}
      />
      <Switch
        label="Vista compacta"
        labelPosition="right"
        containerClassName="w-auto"
        value={compact}
        onChange={() => setCompact((value) => !value)}
      />
    </VStack>
  );
}
