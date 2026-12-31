import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export function BoxBasic() {
  return (
    <Box className="rounded-lg bg-primary-500 p-5">
      <Text className="text-typography-0">Contenido dentro de un Box</Text>
    </Box>
  );
}
