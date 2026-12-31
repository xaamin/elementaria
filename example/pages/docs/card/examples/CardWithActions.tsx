import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export function CardWithActions() {
  return (
    <Card className="w-full max-w-sm rounded-lg border border-outline-200 bg-background-0">
      <Card.Body className="gap-2 p-4">
        <Card.Title size="md">Factura A-1024</Card.Title>
        <Card.Text>
          <Text className="text-typography-500">
            Vence el 15 de marzo por $12,450.00
          </Text>
        </Card.Text>
      </Card.Body>
      <Card.Footer className="justify-end gap-2 border-t border-outline-200 p-4">
        <Button
          size="sm"
          variant="light"
        >
          Descargar
        </Button>
        <Button size="sm">Registrar pago</Button>
      </Card.Footer>
    </Card>
  );
}
