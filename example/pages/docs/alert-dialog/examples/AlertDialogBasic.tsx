import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export function AlertDialogBasic() {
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
        Archivar
      </Button>
      <AlertDialog
        isOpen={isOpen}
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">Archivar registro</Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>El registro dejara de aparecer en el listado principal.</Text>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cancelar
          </Button>
          <Button onPress={close}>Archivar</Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}
