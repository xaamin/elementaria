import { useState } from 'react';

import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { Portal } from '@/components/ui/portal';
import { Text } from '@/components/ui/text';

export function PortalFloating() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        className="self-center"
        onPress={() => setIsOpen(true)}
      >
        Mostrar aviso
      </Button>
      <Portal isOpen={isOpen}>
        <Box className="absolute bottom-6 left-6 right-6 gap-4 rounded-lg border border-outline-300 bg-background-0 p-6 shadow-lg">
          <Text>Este aviso se renderiza fuera del contenedor actual.</Text>
          <Button
            className="self-end"
            variant="light"
            onPress={() => setIsOpen(false)}
          >
            Cerrar
          </Button>
        </Box>
      </Portal>
    </>
  );
}
