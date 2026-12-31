import { Stepper, type Step } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const steps: Step[] = [
  {
    id: 'cart',
    title: 'Carrito',
    description: 'Revisa tus productos',
    content: <Text>3 productos en el carrito.</Text>,
  },
  {
    id: 'shipping',
    title: 'Envio',
    description: 'Direccion de entrega',
    content: <Text>Entrega en Av. Reforma 100.</Text>,
  },
  {
    id: 'payment',
    title: 'Pago',
    description: 'Metodo de pago',
    content: <Text>Tarjeta terminada en 4242.</Text>,
  },
];

export function StepperBasic() {
  return (
    <VStack className="w-full">
      <Stepper
        steps={steps}
        nextLabel="Siguiente"
        previousLabel="Anterior"
        completeLabel="Pagar"
      />
    </VStack>
  );
}
