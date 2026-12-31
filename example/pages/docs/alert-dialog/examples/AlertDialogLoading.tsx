import { useState } from 'react';

import { AlertDialog } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export function AlertDialogLoading() {
  const [isOpen, setIsOpen] = useState(false);

  const [busy, setBusy] = useState(false);

  const close = () => {
    if (busy) {
      return;
    }

    setIsOpen(false);
  };

  const publish = () => {
    setBusy(true);

    setTimeout(() => {
      setBusy(false);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <>
      <Button
        className="self-center"
        onPress={() => setIsOpen(true)}
      >
        Publicar
      </Button>
      <AlertDialog
        isOpen={isOpen}
        closeOnOverlayClick={!busy}
        isKeyboardDismissable={!busy}
        onClose={close}
      >
        <AlertDialog.Header>
          <Heading size="md">Publicar catalogo</Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          <Text>Los clientes veran los precios nuevos de inmediato.</Text>
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button
            variant="light"
            disabled={busy}
            onPress={close}
          >
            Cancelar
          </Button>
          <Button
            indeterminate={busy}
            onPress={publish}
          >
            Publicar
          </Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </>
  );
}
