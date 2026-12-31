import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { CopyIcon, EditIcon, TrashIcon } from '@/components/ui/icon';

export function ButtonGroupIcons() {
  return (
    <ButtonGroup>
      <Button
        variant="light"
        size="xs"
        icon
        accessibilityLabel="Editar"
      >
        <Button.Icon as={EditIcon} />
      </Button>
      <Button
        variant="light"
        size="xs"
        icon
        accessibilityLabel="Duplicar"
      >
        <Button.Icon as={CopyIcon} />
      </Button>
      <Button
        variant="light"
        size="xs"
        icon
        accessibilityLabel="Eliminar"
      >
        <Button.Icon as={TrashIcon} />
      </Button>
    </ButtonGroup>
  );
}
