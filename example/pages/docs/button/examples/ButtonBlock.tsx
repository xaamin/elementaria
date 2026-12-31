import { Button } from '@/components/ui/button';
import { VStack } from '@/components/ui/vstack';

export function ButtonBlock() {
  return (
    <VStack className="w-full gap-2">
      <Button block>Continuar</Button>
      <Button
        variant="light"
        block
      >
        Cancelar
      </Button>
    </VStack>
  );
}
