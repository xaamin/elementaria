import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

export function ModalClosable() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        className="self-center"
        variant="light"
        onPress={() => setIsOpen(true)}
      >
        Ver terminos
      </Button>
      <Modal
        isOpen={isOpen}
        closable
        onClose={close}
      >
        <Modal.Header>Terminos del servicio</Modal.Header>
        <Modal.Body>
          <Text>El boton Cerrar del encabezado llama a onClose.</Text>
        </Modal.Body>
      </Modal>
    </>
  );
}
