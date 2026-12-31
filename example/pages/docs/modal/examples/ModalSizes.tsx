import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Modal, type ModalProps } from '@/components/ui/modal';
import { Text } from '@/components/ui/text';

const sizes: ModalProps['size'][] = ['xs', 'sm', 'md', 'lg', 'xl', 'full'];

export function ModalSizes() {
  const [isOpen, setIsOpen] = useState(false);

  const [size, setSize] = useState<ModalProps['size']>('md');

  const open = (value: ModalProps['size']) => {
    setSize(value);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <HStack className="flex-wrap justify-center gap-2">
        {sizes.map((value) => (
          <Button
            key={value}
            size="sm"
            variant="light"
            onPress={() => open(value)}
          >
            {value}
          </Button>
        ))}
      </HStack>
      <Modal
        isOpen={isOpen}
        size={size}
        onClose={close}
      >
        <Modal.Header>{`Tamano ${size}`}</Modal.Header>
        <Modal.Body>
          <Text>size controla el ancho maximo del contenido.</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button onPress={close}>Cerrar</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
