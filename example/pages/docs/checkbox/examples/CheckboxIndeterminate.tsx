import { useState } from 'react';

import { Checkbox } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

const modules = ['Facturas', 'Clientes', 'Productos'];

export function CheckboxIndeterminate() {
  const [selected, setSelected] = useState<string[]>(['Facturas']);

  const allSelected = selected.length === modules.length;

  const someSelected = selected.length > 0 && !allSelected;

  const toggleAll = (checked: boolean) => {
    setSelected(checked ? modules : []);
  };

  const toggle = (module: string, checked: boolean) => {
    setSelected((current) =>
      checked
        ? [...current, module]
        : current.filter((item) => item !== module),
    );
  };

  return (
    <VStack className="gap-3">
      <Checkbox
        isChecked={allSelected}
        isIndeterminate={someSelected}
        onChange={toggleAll}
      >
        Todos los modulos
      </Checkbox>
      <VStack className="gap-3 pl-6">
        {modules.map((module) => (
          <Checkbox
            key={module}
            value={module}
            isChecked={selected.includes(module)}
            onChange={(checked) => toggle(module, checked)}
          >
            {module}
          </Checkbox>
        ))}
      </VStack>
    </VStack>
  );
}
