import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export function BoxAccessible() {
  return (
    <Box
      role="region"
      aria-label="Resumen del pedido"
      className="gap-1 rounded-lg border border-outline-200 p-4"
    >
      <Text bold>3 articulos</Text>
      <Text size="sm">Total: $480.00 MXN</Text>
    </Box>
  );
}
