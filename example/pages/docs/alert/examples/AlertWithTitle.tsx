import { Alert } from '@/components/ui/alert';
import { VStack } from '@/components/ui/vstack';

export function AlertWithTitle() {
  return (
    <VStack className="w-full">
      <Alert
        variant="danger"
        title="No se pudo guardar"
        description="Corrige los datos e intenta de nuevo."
      >
        El RFC del receptor no es valido.
      </Alert>
    </VStack>
  );
}
