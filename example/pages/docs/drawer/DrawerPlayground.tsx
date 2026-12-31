import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer, type DrawerProps } from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export interface DrawerPlaygroundProps {
  anchor?: DrawerProps['anchor'];
  size?: DrawerProps['size'];
}

export function DrawerPlayground({ anchor, size }: DrawerPlaygroundProps) {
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
        Abrir panel
      </Button>
      <Drawer
        isOpen={isOpen}
        anchor={anchor}
        size={size}
        onClose={close}
      >
        <Drawer.Header>
          <Heading size="md">Detalle</Heading>
        </Drawer.Header>
        <Drawer.Body>
          <Text>Informacion del registro.</Text>
        </Drawer.Body>
        <Drawer.Footer>
          <Button
            variant="light"
            onPress={close}
          >
            Cerrar
          </Button>
        </Drawer.Footer>
      </Drawer>
    </>
  );
}
