import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Confirm } from '@/components/ui/confirm';

export interface ConfirmPlaygroundProps {
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
}

export function ConfirmPlayground({
  title,
  description,
  confirmText,
  cancelText,
}: ConfirmPlaygroundProps) {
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
        Abrir confirmacion
      </Button>
      <Confirm
        isOpen={isOpen}
        title={title}
        description={description}
        confirmText={confirmText}
        cancelText={cancelText}
        onConfirm={close}
        onCancel={close}
      />
    </>
  );
}
