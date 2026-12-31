import { useState } from 'react';

import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function PressableCard() {
  const [opened, setOpened] = useState(0);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Abrir factura F-1024"
      className="w-64 rounded-lg border border-outline-200 p-4"
      onPress={() => setOpened((value) => value + 1)}
    >
      <VStack className="gap-1">
        <Text bold>Factura F-1024</Text>
        <Text size="sm">Pendiente de pago</Text>
        <Text size="xs">Abierta {opened} veces</Text>
      </VStack>
    </Pressable>
  );
}
