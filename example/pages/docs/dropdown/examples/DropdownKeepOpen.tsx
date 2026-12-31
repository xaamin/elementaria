import { useState } from 'react';

import { Dropdown } from '@/components/ui/dropdown';

export function DropdownKeepOpen() {
  const [quantity, setQuantity] = useState(1);

  return (
    <Dropdown>
      <Dropdown.Toggle>{`Cantidad: ${quantity}`}</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item
          size="sm"
          closeOnSelect={false}
          onPress={() => setQuantity((value) => value + 1)}
        >
          Agregar uno
        </Dropdown.Item>
        <Dropdown.Item
          size="sm"
          closeOnSelect={false}
          onPress={() => setQuantity((value) => Math.max(1, value - 1))}
        >
          Quitar uno
        </Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item size="sm">Listo</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
