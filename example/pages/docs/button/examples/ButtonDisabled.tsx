import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';

export function ButtonDisabled() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Button
        size="sm"
        disabled
      >
        Guardar
      </Button>
      <Button
        size="sm"
        variant="danger"
        outline
        disabled
      >
        Eliminar
      </Button>
      <Button
        size="sm"
        variant="secondary"
        disabled
      >
        Cancelar
      </Button>
    </HStack>
  );
}
