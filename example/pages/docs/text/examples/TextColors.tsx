import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TextColors() {
  return (
    <VStack className="gap-2">
      <Text>Color por defecto</Text>
      <Text className="text-typography-500">Texto secundario</Text>
      <Text className="text-primary-600">Texto primario</Text>
      <Text className="text-success-600">Pago registrado</Text>
      <Text className="text-error-600">El RFC no es valido</Text>
    </VStack>
  );
}
