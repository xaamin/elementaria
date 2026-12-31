import { Select } from '@/components/ui/form';
import type { SelectOption } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

const options: SelectOption[] = [
  { value: 'mxn', label: 'Peso mexicano' },
  { value: 'usd', label: 'Dolar estadounidense' },
];

export function SelectStates() {
  return (
    <VStack className="w-full max-w-sm gap-4">
      <Select
        label="Deshabilitado"
        options={options}
        value="mxn"
        isDisabled
      />
      <Select
        label="Con error"
        placeholder="Selecciona una moneda"
        options={options}
        error="El campo moneda es obligatorio."
        isFieldDirty
      />
    </VStack>
  );
}
