import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const stats = [
  { label: 'Ventas', value: '$12,400' },
  { label: 'Pedidos', value: '38' },
  { label: 'Clientes', value: '21' },
];

export function HStackResponsive() {
  return (
    <HStack
      space="md"
      responsive
      className="w-full"
    >
      {stats.map(({ label, value }) => (
        <Box
          key={label}
          className="flex-1 rounded-lg border border-outline-200 p-4"
        >
          <Text size="sm">{label}</Text>
          <Text bold>{value}</Text>
        </Box>
      ))}
    </HStack>
  );
}
