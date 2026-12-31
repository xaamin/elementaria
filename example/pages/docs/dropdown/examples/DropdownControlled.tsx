import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Dropdown } from '@/components/ui/dropdown';
import { HStack } from '@/components/ui/hstack';

export function DropdownControlled() {
  const [open, setOpen] = useState(false);

  return (
    <HStack className="items-center gap-2">
      <Button
        variant="link"
        size="sm"
        onPress={() => setOpen(true)}
      >
        Abrir desde fuera
      </Button>
      <Dropdown
        show={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
      >
        <Dropdown.Toggle>Opciones</Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item size="sm">Exportar</Dropdown.Item>
          <Dropdown.Item size="sm">Imprimir</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </HStack>
  );
}
