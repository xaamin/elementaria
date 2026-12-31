import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export function CardBasic() {
  return (
    <Card className="w-full max-w-sm gap-2 rounded-lg border border-outline-200 bg-background-0 p-4">
      <Card.Title size="md">Resumen del mes</Card.Title>
      <Card.Text>
        <Text className="text-typography-500">
          Se emitieron 48 facturas y se registraron 31 pagos.
        </Text>
      </Card.Text>
    </Card>
  );
}
