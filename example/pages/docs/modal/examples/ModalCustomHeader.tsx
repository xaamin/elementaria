import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Modal } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

export function ModalCustomHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        className="self-center"
        variant="secondary"
        onPress={() => setIsOpen(true)}
      >
        Ver factura
      </Button>
      <Modal
        isOpen={isOpen}
        size="lg"
        closable
        onClose={close}
      >
        <Modal.Header>
          <HStack className="items-center gap-2">
            <Modal.Title>Factura A-102</Modal.Title>
            <Badge variant="success">Pagada</Badge>
          </HStack>
        </Modal.Header>
        <Modal.Body>
          <Text>Total: $12,450.00 MXN</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button onPress={close}>Listo</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
