import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { CloseIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function DrawerBasic() {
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
        Ver recepcion
      </Button>
      <Drawer
        isOpen={isOpen}
        anchor="right"
        onClose={close}
      >
        <Drawer.Header>
          <Heading size="md">Recepcion R-204</Heading>
          <Drawer.Close accessibilityLabel="Cerrar panel">
            <Icon as={CloseIcon} />
          </Drawer.Close>
        </Drawer.Header>
        <Drawer.Body>
          <VStack className="gap-2">
            <Text>Proveedor: Papeleria del Centro</Text>
            <Text>Articulos: 12</Text>
            <Text>Estado: pendiente de revision</Text>
          </VStack>
        </Drawer.Body>
        <Drawer.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cerrar
          </Button>
          <Button onPress={close}>Aprobar</Button>
        </Drawer.Footer>
      </Drawer>
    </>
  );
}
