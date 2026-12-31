import { Card } from '@/components/ui/card';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const metrics = [
  { label: 'Ventas', value: '$84,300' },
  { label: 'Por cobrar', value: '$12,450' },
  { label: 'Clientes', value: '126' },
];

export function CardMetric() {
  return (
    <HStack className="flex-wrap justify-center gap-3">
      {metrics.map((metric) => (
        <Card
          key={metric.label}
          className="w-36 gap-1 rounded-lg bg-background-50 p-4"
        >
          <Text
            size="sm"
            className="text-typography-500"
          >
            {metric.label}
          </Text>
          <Card.Title size="xl">{metric.value}</Card.Title>
        </Card>
      ))}
    </HStack>
  );
}
