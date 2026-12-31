import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function AlertComposed() {
  return (
    <VStack className="w-full">
      <Alert variant="info">
        <Alert.Heading>Nueva version disponible</Alert.Heading>
        <Alert.Description>
          <Text>Actualiza para obtener las mejoras mas recientes.</Text>
          <Text size="sm">La actualizacion tarda menos de un minuto.</Text>
        </Alert.Description>
        <Button
          size="xs"
          variant="info"
        >
          Actualizar
        </Button>
      </Alert>
    </VStack>
  );
}
