import { HStack } from '@/components/ui/hstack';
import { Spinner } from '@/components/ui/spinner';
import { Text } from '@/components/ui/text';

export function SpinnerWithLabel() {
  return (
    <HStack className="items-center gap-2">
      <Spinner aria-label="Cargando facturas" />
      <Text>Cargando facturas...</Text>
    </HStack>
  );
}
