import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Tabs } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TabsKeepState() {
  const [items, setItems] = useState(0);

  return (
    <VStack className="w-full">
      <Tabs
        activeTab="cart"
        tabs={[
          {
            tabKey: 'cart',
            label: 'Carrito',
            content: (
              <VStack className="items-start gap-2 p-4">
                <Text>Productos: {items}</Text>
                <Button
                  size="sm"
                  onPress={() => setItems((value) => value + 1)}
                >
                  Agregar producto
                </Button>
              </VStack>
            ),
          },
          {
            tabKey: 'summary',
            label: 'Resumen',
            content: <Text className="p-4">Total de productos: {items}</Text>,
          },
        ]}
      />
    </VStack>
  );
}
