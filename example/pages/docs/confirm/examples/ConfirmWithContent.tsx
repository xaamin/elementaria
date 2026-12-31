import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Confirm } from '@/components/ui/confirm';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const invoices = ['Factura A-102', 'Factura A-103', 'Factura A-110'];

export function ConfirmWithContent() {
  const [isOpen, setIsOpen] = useState(false);

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        className="self-center"
        variant="secondary"
        onPress={() => setIsOpen(true)}
      >
        Cancelar facturas
      </Button>
      <Confirm
        isOpen={isOpen}
        title="Cancelar 3 facturas"
        description="Se cancelaran los siguientes comprobantes:"
        confirmText="Cancelar facturas"
        cancelText="Volver"
        onConfirm={close}
        onCancel={close}
      >
        <VStack className="mt-2 gap-1">
          {invoices.map((invoice) => (
            <Text
              key={invoice}
              size="sm"
              bold
            >
              {invoice}
            </Text>
          ))}
        </VStack>
      </Confirm>
    </>
  );
}
