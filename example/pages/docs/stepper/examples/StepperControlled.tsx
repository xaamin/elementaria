import { useState } from 'react';

import { Stepper, type Step } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const steps: Step[] = [
  { id: 'data', title: 'Datos' },
  { id: 'documents', title: 'Documentos' },
  { id: 'review', title: 'Revision' },
];

export function StepperControlled() {
  const [active, setActive] = useState(0);

  const [completed, setCompleted] = useState(false);

  return (
    <VStack className="w-full gap-3">
      <Stepper
        steps={steps}
        activeStep={active}
        onStepChange={setActive}
        onComplete={() => setCompleted(true)}
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Enviar"
      />
      <Text size="sm">
        Paso actual: {active + 1}
        {completed ? ' (enviado)' : ''}
      </Text>
    </VStack>
  );
}
