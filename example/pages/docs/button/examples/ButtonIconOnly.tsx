import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { EditIcon, TrashIcon } from '@/components/ui/icon';

export function ButtonIconOnly() {
  return (
    <HStack className="justify-center gap-2">
      <Button
        size="sm"
        icon
        rounded
        accessibilityLabel="Editar"
      >
        <Button.Icon as={EditIcon} />
      </Button>
      <Button
        size="sm"
        variant="danger"
        icon
        rounded
        outline
        accessibilityLabel="Eliminar"
      >
        <Button.Icon as={TrashIcon} />
      </Button>
    </HStack>
  );
}
