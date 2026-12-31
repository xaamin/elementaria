import { useState } from 'react';

import { Alert } from '@/components/ui/alert';
import { Box } from '@/components/ui/box';
import { Input } from '@/components/ui/form';
import { Spinner } from '@/components/ui/spinner';
import { Stepper, type Step } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

import { useStepRequest, type RequestProgress } from '../hooks/useStepRequest';

type Values = { email: string; name: string };

const initialValues: Values = { email: '', name: '' };

const rulesByStep: Record<string, string[]>[] = [
  { email: ['required', 'email'] },
  { name: ['required', 'min:3'] },
  {},
];

function RequestStatus({ progress }: { progress: RequestProgress }) {
  const { pendingStep, completedSteps, result, error } = progress;

  const percentage = Math.round((completedSteps.length / 3) * 100);

  return (
    <VStack space="sm">
      <Text>
        Solicitudes completadas: {completedSteps.length}/3 ({percentage}%)
      </Text>
      <Box
        role="progressbar"
        aria-label="Progreso de solicitudes"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="h-2 overflow-hidden rounded-full bg-background-200"
      >
        <Box
          className="h-full bg-primary-600"
          style={{ width: `${percentage}%` }}
        />
      </Box>
      {pendingStep !== null && (
        <VStack space="xs">
          <Spinner size="small" />
          <Text>Consultando JSONPlaceholder /posts/{pendingStep + 1}...</Text>
        </VStack>
      )}
      {!!error && (
        <Alert variant="danger">{error} Pulsa de nuevo para reintentar.</Alert>
      )}
      {result && (
        <Text size="sm">
          Respuesta #{result.id}: {result.title}
        </Text>
      )}
    </VStack>
  );
}

export function StepperRequest() {
  const [activeStep, setActiveStep] = useState(0);

  const [completed, setCompleted] = useState(false);

  const { runStep, progress } = useStepRequest();

  const { bind, values, handleSubmit } = useValidator<Values>(
    rulesByStep[activeStep],
    initialValues,
  );

  const steps: Step[] = [
    {
      id: 'account',
      title: 'Cuenta',
      description: 'Correo de acceso',
      content: (
        <Input
          label="Email de la cuenta"
          type="email"
          isRequired
          {...bind('email')}
        />
      ),
    },
    {
      id: 'profile',
      title: 'Perfil',
      description: 'Datos del perfil',
      content: (
        <Input
          label="Nombre del perfil"
          isRequired
          {...bind('name')}
        />
      ),
    },
    {
      id: 'review',
      title: 'Revision',
      description: 'Confirmar datos',
      content: (
        <VStack space="xs">
          <Text>Email: {values.email}</Text>
          <Text>Nombre: {values.name}</Text>
        </VStack>
      ),
    },
  ];

  const handleBeforeNext = async (step: number) => {
    let isValid = true;

    if (step !== 2) {
      isValid = false;

      // handleSubmit solo ejecuta el callback si los campos del paso son validos.
      handleSubmit(() => {
        isValid = true;
      })();
    }

    if (!isValid) {
      return false;
    }

    return runStep(step);
  };

  return (
    <VStack
      space="md"
      className="w-full"
    >
      <Text size="sm">
        Cada paso se valida y despues consulta un post publico de
        JSONPlaceholder antes de avanzar. Los datos escritos no se envian.
      </Text>
      <Stepper
        steps={steps}
        activeStep={activeStep}
        allowStepSelect={false}
        onStepChange={(step) => {
          setActiveStep(step);
          setCompleted(false);
        }}
        onBeforeNext={handleBeforeNext}
        onComplete={() => setCompleted(true)}
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Completar"
      />
      <RequestStatus progress={progress} />
      {completed && (
        <Text>Registro completado. El formulario no se envio.</Text>
      )}
    </VStack>
  );
}
