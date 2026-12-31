import { Card } from '@/components/ui/card';
import { Stats } from '@/components/ui/stats';

export function StatsInCard() {
  return (
    <Card className="items-center gap-2 rounded-lg border border-outline-200 bg-background-0 p-4">
      <Card.Title size="sm">Perfil del vendedor</Card.Title>
      <Stats
        data={[
          { label: 'Ventas', value: 128 },
          { label: 'Clientes', value: 42 },
          { label: 'Devoluciones', value: 3 },
        ]}
      />
    </Card>
  );
}
