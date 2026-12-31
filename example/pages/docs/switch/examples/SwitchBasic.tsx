import { useState } from 'react';

import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function SwitchBasic() {
  const [enabled, setEnabled] = useState(false);

  return (
    <VStack className="items-center gap-2">
      <Switch
        label="Notificaciones"
        containerClassName="w-auto"
        value={enabled}
        onChange={() => setEnabled((value) => !value)}
      />
      <Text size="sm">{enabled ? 'Activadas' : 'Desactivadas'}</Text>
    </VStack>
  );
}
