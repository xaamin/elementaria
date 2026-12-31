import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export function BoxPosition() {
  return (
    <Box className="relative h-32 w-64 rounded-lg bg-background-100 p-4">
      <Text>Contenedor relativo</Text>
      <Box className="absolute bottom-3 right-3 rounded-full bg-success-500 px-3 py-1">
        <Text
          size="xs"
          className="text-typography-0"
        >
          Nuevo
        </Text>
      </Box>
    </Box>
  );
}
