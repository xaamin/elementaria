import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Confirm } from '@/components/ui/confirm';

export function ConfirmCustomText() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        className="self-center"
        variant="danger"
        onPress={() => setIsOpen(true)}
      >
        Eliminar
      </Button>
      <Confirm
        isOpen={isOpen}
        title="Eliminar registro"
        description="Esta accion no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Conservar"
        onConfirm={close}
        onCancel={close}
      />
    </>
  );
}
