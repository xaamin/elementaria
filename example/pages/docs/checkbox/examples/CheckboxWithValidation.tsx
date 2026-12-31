import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

type Values = { terminos: boolean };

const rules = { terminos: ['accepted'] };

const initialValues: Values = { terminos: false };

export function CheckboxWithValidation() {
  const { bind, handleSubmit } = useValidator<Values>(rules, initialValues);

  const [accepted, setAccepted] = useState(false);

  const submit = handleSubmit(() => setAccepted(true));

  return (
    <VStack className="gap-4">
      <Checkbox
        label="Acepto los terminos y condiciones"
        {...bind('terminos', { type: 'checkbox' })}
      />
      <Button
        size="sm"
        onPress={submit}
      >
        Continuar
      </Button>
      {accepted && <Text>Terminos aceptados.</Text>}
    </VStack>
  );
}
