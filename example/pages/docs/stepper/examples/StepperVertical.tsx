import { Stepper, type Step } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const steps: Step[] = [
  {
    id: 'organization',
    title: 'Organizacion',
    description: 'Razon social y RFC',
    content: <Text>Captura los datos de la organizacion.</Text>,
  },
  {
    id: 'certificates',
    title: 'Certificados',
    description: 'Opcional por ahora',
    disabled: true,
  },
  {
    id: 'series',
    title: 'Series',
    description: 'Folios de facturacion',
    content: <Text>Define la serie y el folio inicial.</Text>,
  },
];

export function StepperVertical() {
  return (
    <VStack className="w-full">
      <Stepper
        steps={steps}
        orientation="vertical"
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Guardar"
      />
    </VStack>
  );
}
