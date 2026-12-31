import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';

export function ButtonGroupBasic() {
  return (
    <ButtonGroup>
      <Button
        variant="light"
        size="sm"
      >
        Anterior
      </Button>
      <Button
        variant="light"
        size="sm"
      >
        Hoy
      </Button>
      <Button
        variant="light"
        size="sm"
      >
        Siguiente
      </Button>
    </ButtonGroup>
  );
}
