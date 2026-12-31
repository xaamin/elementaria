import { Stepper, type Step } from '@/components/ui/stepper';
import { VStack } from '@/components/ui/vstack';

const steps: Step[] = [
  { id: 'account', title: 'Cuenta', description: 'Correo y contrasena' },
  { id: 'profile', title: 'Perfil', description: 'Nombre y telefono' },
  { id: 'plan', title: 'Plan', description: 'Elige una suscripcion' },
  { id: 'confirm', title: 'Confirmar', description: 'Revisa y termina' },
];

export function StepperActiveLabel() {
  return (
    <VStack className="w-full">
      <Stepper
        steps={steps}
        labelPlacement="active-bottom"
        mobileIndicator="progress"
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Terminar"
      />
    </VStack>
  );
}
