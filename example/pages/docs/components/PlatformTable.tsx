import { type Column, DataTable } from '@/components/ui/datatable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import type { PlatformOutput } from '../types';

export interface PlatformTableProps {
  name: string;
  platforms: readonly PlatformOutput[];
}

const columns: Column<PlatformOutput>[] = [
  {
    name: 'Plataforma',
    dataKey: 'platform',
    onCell: () => ({ className: 'min-w-[160px]' }),
  },
  {
    name: 'Salida',
    dataKey: 'output',
    cell: (output: string) => (
      <Text
        size="sm"
        className="font-mono text-primary-600"
      >
        {output}
      </Text>
    ),
  },
];

export function PlatformTable({ name, platforms }: PlatformTableProps) {
  return (
    <VStack
      role="group"
      aria-label={`Salida de ${name} por plataforma`}
      className="overflow-hidden rounded-lg border border-outline-200"
    >
      <DataTable
        columns={columns}
        data={[...platforms]}
        rowKey="platform"
      />
    </VStack>
  );
}
