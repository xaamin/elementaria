import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer, type DrawerProps } from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const sizes: DrawerProps['size'][] = ['xs', 'sm', 'md', 'lg', 'xl', 'full'];

export function DrawerSizes() {
  const [isOpen, setIsOpen] = useState(false);

  const [size, setSize] = useState<DrawerProps['size']>('md');

  const open = (value: DrawerProps['size']) => {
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
      <Drawer
        isOpen={isOpen}
        anchor="right"
        size={size}
        onClose={close}
      >
        <Drawer.Header>
          <Heading size="md">Tamano {size}</Heading>
        </Drawer.Header>
        <Drawer.Body>
          <Text>Con anchor lateral, size controla el ancho del panel.</Text>
        </Drawer.Body>
        <Drawer.Footer>
          <Button onPress={close}>Cerrar</Button>
        </Drawer.Footer>
      </Drawer>
    </>
  );
}
