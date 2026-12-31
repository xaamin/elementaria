import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export interface AlertDialogPlaygroundProps {
  size?: string;
  closeOnOverlayClick: boolean;
  isKeyboardDismissable: boolean;
  title: string;
}

export function AlertDialogPlayground({
  size,
  closeOnOverlayClick,
  isKeyboardDismissable,
  title,
}: AlertDialogPlaygroundProps) {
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
        Abrir dialogo
      </Button>
      <AlertDialog
        isOpen={isOpen}
        size={size}
        closeOnOverlayClick={closeOnOverlayClick}
        isKeyboardDismissable={isKeyboardDismissable}
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">{title || 'Dialogo'}</Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>Revisa la informacion antes de continuar.</Text>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cancelar
          </Button>
          <Button onPress={close}>Continuar</Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}
