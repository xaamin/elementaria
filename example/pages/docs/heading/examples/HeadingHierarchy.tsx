import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function HeadingHierarchy() {
  return (
    <VStack className="w-full max-w-md gap-3">
      <Heading size="2xl">Facturas</Heading>
      <Text className="text-typography-500">
        Comprobantes emitidos durante el periodo actual.
      </Text>
      <Heading size="xl">Pendientes de pago</Heading>
      <Text>Tres facturas vencen esta semana.</Text>
      <Heading size="lg">Clientes con adeudo</Heading>
      <Text>Revisa el estado de cuenta de cada cliente.</Text>
    </VStack>
  );
}
