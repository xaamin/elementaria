import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Stepper, type Step } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function StepperValidation() {
  const [accepted, setAccepted] = useState(false);

  const [message, setMessage] = useState('');

  const steps: Step[] = [
    {
      id: 'terms',
      title: 'Terminos',
      content: (
        <VStack className="items-start gap-2">
          <Button
            size="sm"
            variant={accepted ? 'success' : 'light'}
            onPress={() => setAccepted((value) => !value)}
          >
            {accepted ? 'Terminos aceptados' : 'Aceptar terminos'}
          </Button>
          {!!message && <Text size="sm">{message}</Text>}
        </VStack>
      ),
    },
    {
      id: 'done',
      title: 'Listo',
      content: <Text>Cuenta creada.</Text>,
    },
  ];

  const validate = async () => {
    setMessage('Validando...');

    await wait(800);

    if (!accepted) {
      setMessage('Acepta los terminos para continuar.');

      return false;
    }

    setMessage('');

    return true;
  };

  return (
    <VStack className="w-full">
      <Stepper
        steps={steps}
        allowStepSelect={false}
        onBeforeNext={validate}
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Finalizar"
      />
    </VStack>
  );
}
