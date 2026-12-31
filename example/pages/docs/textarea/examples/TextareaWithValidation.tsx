import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type Values = { motivo: string };

const rules = { motivo: ['required', 'min:10'] };

const initialValues: Values = { motivo: '' };

export function TextareaWithValidation() {
  const { bind, handleSubmit } = useValidator<Values>(rules, initialValues);

  const [sent, setSent] = useState(false);

  const submit = handleSubmit(() => setSent(true));

  return (
    <VStack className="w-full max-w-sm gap-4">
      <Textarea
        label="Motivo de cancelacion"
        isRequired
        {...bind('motivo')}
      />
      <Button
        size="sm"
        onPress={submit}
      >
        Validar
      </Button>
      {sent && <Text>Motivo valido.</Text>}
    </VStack>
  );
}
