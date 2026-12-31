import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { AddIcon, DownloadIcon } from '@/components/ui/icon';

export function ButtonWithIcon() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Button size="sm">
        <Button.Icon as={AddIcon} />
        <Button.Text>Crear registro</Button.Text>
      </Button>
      <Button
        size="sm"
        variant="secondary"
        outline
      >
        <Button.Text>Descargar</Button.Text>
        <Button.Icon as={DownloadIcon} />
      </Button>
    </HStack>
  );
}
