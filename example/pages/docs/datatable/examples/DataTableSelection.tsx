import { useState } from 'react';

import {
  DataTable,
  type Column,
  type SelectionChange,
} from '@/components/ui/datatable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type Expense = { id: number; concept: string; amount: number };

const expenses: Expense[] = [
  { id: 10, concept: 'Hospedaje', amount: 2400 },
  { id: 11, concept: 'Transporte', amount: 650 },
  { id: 12, concept: 'Alimentos', amount: 420 },
];

const columns: Column<Expense>[] = [
  { name: 'Concepto', dataKey: 'concept' },
  {
    name: 'Importe',
    dataKey: 'amount',
    cell: (value: number) => `$${value.toFixed(2)}`,
  },
];

export function DataTableSelection() {
  const [selection, setSelection] = useState<SelectionChange<Expense>>({
    selectedRowKeys: [],
    selectedRows: [],
  });

  const { selectedRowKeys, selectedRows } = selection;

  const total = selectedRows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <VStack className="w-full gap-3">
      <DataTable
        columns={columns}
        data={expenses}
        rowKey="id"
        rowSelection={{ selectedRowKeys, onChange: setSelection }}
      />
      <Text>
        {selectedRowKeys.length} seleccionados, total ${total.toFixed(2)}
      </Text>
    </VStack>
  );
}
