import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Confirm } from '@/components/ui/confirm';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function ConfirmBasic() {
  const [isOpen, setIsOpen] = useState(false);

  const [result, setResult] = useState('Sin respuesta');

  const confirm = () => {
    setResult('Confirmado');
    setIsOpen(false);
  };

  const cancel = () => {
    setResult('Cancelado');
    setIsOpen(false);
  };

  return (
    <VStack className="items-center gap-3">
      <Button onPress={() => setIsOpen(true)}>Enviar solicitud</Button>
      <Text size="sm">{result}</Text>
      <Confirm
        isOpen={isOpen}
        title="Enviar solicitud"
        description="La solicitud se enviara al area de compras para su revision."
        onConfirm={confirm}
        onCancel={cancel}
      />
    </VStack>
  );
}
