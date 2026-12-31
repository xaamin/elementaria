import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const sizes = ['xs', 'sm', 'md', 'lg', 'full'];

export function AlertDialogSizes() {
  const [isOpen, setIsOpen] = useState(false);

  const [size, setSize] = useState('md');

  const open = (value: string) => {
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
      <AlertDialog
        isOpen={isOpen}
        size={size}
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">Tamano {size}</Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>El ancho del contenido depende de size.</Text>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button onPress={close}>Entendido</Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}
