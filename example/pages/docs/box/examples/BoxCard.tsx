import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';

export function BoxCard() {
  return (
    <Box className="w-full max-w-sm gap-2 rounded-xl border border-outline-200 bg-background-0 p-5">
      <Heading size="md">Factura F-1024</Heading>
      <Text size="sm">Emitida el 12 de noviembre por $1,250.00 MXN.</Text>
    </Box>
  );
}
