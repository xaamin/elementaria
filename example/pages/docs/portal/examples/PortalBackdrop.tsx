import { useState } from 'react';

import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Portal } from '@/components/ui/portal';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

export function PortalBackdrop() {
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
        Abrir capa
      </Button>
      <Portal
        isOpen={isOpen}
        onRequestClose={close}
      >
        <Box className="absolute inset-0 items-center justify-center">
          <Pressable
            className="absolute inset-0 bg-black/50"
            accessibilityLabel="Cerrar capa"
            onPress={close}
          />
          <Box className="w-80 gap-3 rounded-lg bg-background-0 p-6">
            <Heading size="md">Capa propia</Heading>
            <Text>Portal no agrega fondo ni foco: esta capa los compone.</Text>
            <Button onPress={close}>Cerrar</Button>
          </Box>
        </Box>
      </Portal>
    </>
  );
}
