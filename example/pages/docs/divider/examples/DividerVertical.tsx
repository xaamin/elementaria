import { Divider } from '@/components/ui/divider';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

export function DividerVertical() {
  return (
    <HStack className="h-6 items-center gap-3">
      <Text size="sm">Inicio</Text>
      <Divider orientation="vertical" />
      <Text size="sm">Ventas</Text>
      <Divider orientation="vertical" />
      <Text size="sm">Ayuda</Text>
    </HStack>
  );
}
