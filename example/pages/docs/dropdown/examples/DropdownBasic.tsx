import { useState } from 'react';

import { Dropdown } from '@/components/ui/dropdown';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function DropdownBasic() {
  const [action, setAction] = useState('ninguna');

  return (
    <VStack className="items-center gap-3">
      <Dropdown>
        <Dropdown.Toggle>Acciones</Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item
            size="sm"
            onPress={() => setAction('Editar')}
          >
            Editar
          </Dropdown.Item>
          <Dropdown.Item
            size="sm"
            onPress={() => setAction('Duplicar')}
          >
            Duplicar
          </Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item
            size="sm"
            onPress={() => setAction('Eliminar')}
          >
            Eliminar
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Text size="sm">Ultima accion: {action}</Text>
    </VStack>
  );
}
