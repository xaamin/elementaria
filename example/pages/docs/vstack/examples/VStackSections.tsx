import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function VStackSections() {
  return (
    <VStack
      space="lg"
      className="w-full max-w-sm rounded-xl border border-outline-200 p-5"
    >
      <VStack space="xs">
        <Heading size="sm">Datos de contacto</Heading>
        <Text size="sm">Se usan para enviar los comprobantes.</Text>
      </VStack>
      <VStack space="xs">
        <Text bold>Correo</Text>
        <Text>ventas@ejemplo.com</Text>
      </VStack>
      <VStack space="xs">
        <Text bold>Telefono</Text>
        <Text>55 1234 5678</Text>
      </VStack>
    </VStack>
  );
}
