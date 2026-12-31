import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal, type ModalProps } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

export interface ModalPlaygroundProps {
  size?: ModalProps['size'];
  closable: boolean;
  backdrop: boolean;
  header: string;
}

export function ModalPlayground({
  size,
  closable,
  backdrop,
  header,
}: ModalPlaygroundProps) {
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
        Abrir modal
      </Button>
      <Modal
        isOpen={isOpen}
        size={size}
        closable={closable}
        backdrop={backdrop}
        onClose={close}
      >
        <Modal.Header>{header || 'Detalle'}</Modal.Header>
        <Modal.Body>
          <Text>Contenido del registro.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
