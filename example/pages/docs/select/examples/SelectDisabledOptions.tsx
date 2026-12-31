import { useState } from 'react';

import { Select } from '@/components/ui/form';
import type { SelectOption } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const options: SelectOption[] = [
  { value: 'efectivo', label: 'Efectivo' },
  { value: 'tarjeta', label: 'Tarjeta de credito' },
  { value: 'cheque', label: 'Cheque (no disponible)', disabled: true },
];

export function SelectDisabledOptions() {
  const [method, setMethod] = useState('efectivo');

  return (
    <VStack className="w-full max-w-sm gap-2">
      <Select
        label="Forma de pago"
        options={options}
        value={method}
        onValueChange={setMethod}
      />
      <Text size="sm">Valor seleccionado: {method}</Text>
    </VStack>
  );
}
