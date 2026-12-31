import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';

export function HStackAlignment() {
  return (
    <HStack className="w-full items-center justify-between rounded-lg border border-outline-200 p-3">
      <Heading size="sm">Clientes</Heading>
      <Button
        size="xs"
        className="self-center"
      >
        Nuevo cliente
      </Button>
    </HStack>
  );
}
