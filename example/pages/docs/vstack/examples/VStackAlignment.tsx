import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function VStackAlignment() {
  return (
    <VStack
      space="md"
      className="w-64 items-center rounded-lg border border-outline-200 p-4"
    >
      <Text className="text-center">Tu sesion esta por expirar.</Text>
      <Button
        size="sm"
        className="self-center"
      >
        Continuar
      </Button>
    </VStack>
  );
}
