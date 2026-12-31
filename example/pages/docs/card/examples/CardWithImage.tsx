import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export function CardWithImage() {
  return (
    <Card className="w-72 overflow-hidden rounded-lg border border-outline-200 bg-background-0">
      <Card.Image
        src="https://placehold.co/576x320/png"
        alt="Vista previa del producto"
        size="none"
        className="h-40 w-full"
      />
      <Card.Body className="gap-1 p-4">
        <Card.Title size="md">Cafe de altura</Card.Title>
        <Card.Text>
          <Text size="sm">Bolsa de 500 g, molido medio.</Text>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}
