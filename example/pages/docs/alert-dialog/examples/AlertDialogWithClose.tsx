import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { CloseIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

export function AlertDialogWithClose() {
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
        Ver aviso
      </Button>
      <AlertDialog
        isOpen={isOpen}
        size="sm"
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">Sesion por expirar</Heading>
          <AlertDialog.Close accessibilityLabel="Cerrar aviso">
            <Icon as={CloseIcon} />
          </AlertDialog.Close>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>Guarda tus cambios en los proximos cinco minutos.</Text>
        </AlertDialog.Body>
      </AlertDialog>
    </>
  );
}
