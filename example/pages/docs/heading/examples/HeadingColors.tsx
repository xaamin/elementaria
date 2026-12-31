import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

export function HeadingColors() {
  return (
    <VStack className="gap-2">
      <Heading
        size="md"
        className="text-primary-600"
      >
        Primario
      </Heading>
      <Heading
        size="md"
        className="text-success-600"
      >
        Exito
      </Heading>
      <Heading
        size="md"
        className="text-error-600"
      >
        Error
      </Heading>
      <Heading
        size="md"
        className="text-typography-500"
      >
        Secundario
      </Heading>
    </VStack>
  );
}
