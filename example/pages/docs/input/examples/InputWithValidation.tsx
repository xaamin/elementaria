import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type Values = { correo: string };

const rules = { correo: ['required', 'email'] };

const initialValues: Values = { correo: '' };

export function InputWithValidation() {
  const { bind, handleSubmit } = useValidator<Values>(rules, initialValues);

  const [saved, setSaved] = useState('');

  const submit = handleSubmit(({ correo }) => setSaved(correo));

  return (
    <VStack className="w-full max-w-sm gap-4">
      <Input
        label="Correo"
        placeholder="nombre@organizacion.com"
        keyboardType="email-address"
        autoCapitalize="none"
        isRequired
        {...bind('correo')}
      />
      <Button
        size="sm"
        onPress={submit}
      >
        Validar
      </Button>
      {!!saved && <Text>Correo valido: {saved}</Text>}
    </VStack>
  );
}
