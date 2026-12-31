import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer, type DrawerProps } from '@/components/ui/drawer';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const anchors: DrawerProps['anchor'][] = ['left', 'right', 'top', 'bottom'];

export function DrawerAnchors() {
  const [isOpen, setIsOpen] = useState(false);

  const [anchor, setAnchor] = useState<DrawerProps['anchor']>('left');

  const open = (value: DrawerProps['anchor']) => {
    setAnchor(value);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  return (
    <>
      <HStack className="flex-wrap justify-center gap-2">
        {anchors.map((value) => (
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
        anchor={anchor}
        onClose={close}
      >
        <Drawer.Header>
          <Heading size="md">Panel {anchor}</Heading>
        </Drawer.Header>
        <Drawer.Body>
          <Text>El panel entra desde el borde indicado por anchor.</Text>
        </Drawer.Body>
        <Drawer.Footer>
          <Button onPress={close}>Cerrar</Button>
        </Drawer.Footer>
      </Drawer>
    </>
  );
}
