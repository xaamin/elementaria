import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

export function HeadingTruncated() {
  return (
    <VStack className="w-64">
      <Heading
        size="md"
        isTruncated
      >
        Reporte consolidado de cuentas por cobrar del ultimo trimestre
      </Heading>
    </VStack>
  );
}
