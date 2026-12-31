import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

export function ModalBasic() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        className="self-center"
        onPress={() => setIsOpen(true)}
      >
        Ver detalle
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={close}
      >
        <Modal.Header>Pedido 1042</Modal.Header>
        <Modal.Body>
          <Text>Entrega programada para el viernes a las 10:00.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cerrar
          </Button>
          <Button onPress={close}>Confirmar entrega</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
