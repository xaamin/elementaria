import { useState } from 'react';

import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function AlertDismiss() {
  const [visible, setVisible] = useState(true);

  return (
    <VStack className="w-full gap-2">
      <Alert
        variant="warning"
        dismissible
        show={visible}
        onClose={() => setVisible(false)}
      >
        <Text>Tu sesion expira en 5 minutos.</Text>
        <Button
          size="xs"
          variant="warning"
          outline
          className="mt-2"
          onPress={() => setVisible(false)}
        >
          Entendido
        </Button>
      </Alert>
      {!visible && (
        <Button
          size="sm"
          variant="light"
          className="self-center"
          onPress={() => setVisible(true)}
        >
          Mostrar de nuevo
        </Button>
      )}
    </VStack>
  );
}
