import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { StickyFooter } from '@/components/ui/sticky-footer';
import { Text } from '@/components/ui/text';

export function StickyFooterActions() {
  return (
    <Box className="relative h-48 w-full max-w-md rounded-lg border border-outline-200 p-4 pb-24">
      <Text>Revisa los datos antes de guardar el cliente.</Text>
      <StickyFooter className="justify-end rounded-b-lg border-t border-outline-200">
        <Button
          size="sm"
          variant="light"
        >
          Cancelar
        </Button>
        <Button size="sm">Guardar</Button>
      </StickyFooter>
    </Box>
  );
}
