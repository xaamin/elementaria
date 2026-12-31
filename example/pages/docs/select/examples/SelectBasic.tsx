import { useState } from 'react';

import { Select } from '@/components/ui/form';
import type { SelectOption } from '@/components/ui/form';

const options: SelectOption[] = [
  { value: '601', label: 'General de Ley Personas Morales' },
  { value: '612', label: 'Personas Fisicas con Actividades Empresariales' },
  { value: '626', label: 'Regimen Simplificado de Confianza' },
];

export function SelectBasic() {
  const [regimen, setRegimen] = useState('');

  return (
    <Select
      label="Regimen fiscal"
      placeholder="Selecciona un regimen"
      containerClassName="w-full max-w-sm"
      options={options}
      value={regimen}
      onValueChange={setRegimen}
    />
  );
}
