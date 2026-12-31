import { Divider } from '@/components/ui/divider';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function DividerHorizontal() {
  return (
    <VStack className="w-64 gap-3">
      <Text>Datos fiscales</Text>
      <Divider />
      <Text>Domicilio</Text>
    </VStack>
  );
}
