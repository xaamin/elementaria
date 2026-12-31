import type { FormEvent } from 'react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Form, Input, Select, Textarea } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type Values = { name: string; email: string; category: string; notes: string };

const rules = {
  name: ['required', 'min:3'],
  email: ['required', 'email'],
  category: ['required'],
};

const initialValues: Values = { name: '', email: '', category: '', notes: '' };

const categories = [
  { value: 'personal', label: 'Personal' },
  { value: 'team', label: 'Equipo' },
  { value: 'disabled', label: 'No disponible', disabled: true },
];

export function InputFormComplete() {
  const { bind, handleSubmit } = useValidator<Values>(rules, initialValues);

  const [result, setResult] = useState<Values | null>(null);

  const submit = handleSubmit(setResult);

  return (
    <VStack className="w-full max-w-sm gap-4">
      <Form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          submit();
        }}
      >
        <Input
          label="Nombre"
          isRequired
          {...bind('name')}
        />
        <Input
          label="Email"
          type="email"
          isRequired
          {...bind('email')}
        />
        <Select
          label="Categoria"
          placeholder="Selecciona una opcion"
          isRequired
          options={categories}
          {...bind('category', { type: 'select' })}
        />
        <Textarea
          label="Notas"
          helpText="Campo opcional."
          {...bind('notes')}
        />
        <Button
          type="button"
          onPress={submit}
        >
          Validar formulario
        </Button>
      </Form>
      {result && <Text>Validacion correcta para: {result.name}</Text>}
    </VStack>
  );
}
