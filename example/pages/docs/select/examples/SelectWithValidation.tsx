import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form';
import type { SelectOption } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type Values = { uso: string };

const rules = { uso: ['required'] };

const initialValues: Values = { uso: '' };

const options: SelectOption[] = [
  { value: 'G01', label: 'Adquisicion de mercancias' },
  { value: 'G03', label: 'Gastos en general' },
  { value: 'S01', label: 'Sin efectos fiscales' },
];

export function SelectWithValidation() {
  const { bind, handleSubmit } = useValidator<Values>(rules, initialValues);

  const [saved, setSaved] = useState('');

  const submit = handleSubmit(({ uso }) => setSaved(uso));

  return (
    <VStack className="w-full max-w-sm gap-4">
      <Select
        label="Uso del CFDI"
        placeholder="Selecciona un uso"
        options={options}
        isRequired
        {...bind('uso', { type: 'select' })}
      />
      <Button
        size="sm"
        onPress={submit}
      >
        Validar
      </Button>
      {!!saved && <Text>Uso seleccionado: {saved}</Text>}
    </VStack>
  );
}
