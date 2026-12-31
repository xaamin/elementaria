import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { StickyFooter } from '@/components/ui/sticky-footer';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function StickyFooterSummary() {
  return (
    <Box className="relative h-48 w-full max-w-md rounded-lg border border-outline-200 p-4 pb-24">
      <Text>3 productos en el carrito.</Text>
      <StickyFooter className="items-center justify-between rounded-b-lg bg-background-50">
        <VStack>
          <Text size="sm">Total</Text>
          <Text bold>$1,160.00</Text>
        </VStack>
        <Button
          size="sm"
          className="self-center"
        >
          Cobrar
        </Button>
      </StickyFooter>
    </Box>
  );
}
