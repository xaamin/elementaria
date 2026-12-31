import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function EmptyStateWithAction() {
  const [created, setCreated] = useState(false);

  if (created) {
    return (
      <VStack className="items-center gap-2">
        <Text>Producto creado.</Text>
        <Button
          size="sm"
          variant="light"
          className="self-center"
          onPress={() => setCreated(false)}
        >
          Deshacer
        </Button>
      </VStack>
    );
  }

  return (
    <EmptyState
      title="Sin productos"
      description="Crea el primero para comenzar a vender."
      buttonText="Crear producto"
      buttonVariant="primary"
      buttonAction={() => setCreated(true)}
    />
  );
}
