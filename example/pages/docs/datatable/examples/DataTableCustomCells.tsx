import { Badge } from '@/components/ui/badge';
import { DataTable, type Column } from '@/components/ui/datatable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type Invoice = {
  id: string;
  folio: string;
  customer: string;
  total: number;
  paid: boolean;
};

const invoices: Invoice[] = [
  { id: 'a1', folio: 'F-1001', customer: 'ACME', total: 1250.5, paid: true },
  { id: 'a2', folio: 'F-1002', customer: 'Globex', total: 980, paid: false },
  { id: 'a3', folio: 'F-1003', customer: 'Initech', total: 4310, paid: true },
];

const columns: Column<Invoice>[] = [
  { name: 'Folio', dataKey: 'folio' },
  { name: 'Cliente', dataKey: 'customer' },
  {
    name: 'Estado',
    dataKey: 'paid',
    cell: (_value, item) => (
      <Badge variant={item.paid ? 'success' : 'warning'}>
        {item.paid ? 'Pagada' : 'Pendiente'}
      </Badge>
    ),
  },
  {
    name: 'Total',
    dataKey: 'total',
    onHeader: () => ({ className: 'text-right' }),
    onCell: () => ({ className: 'text-right' }),
    cell: (_value, item) => <Text bold>${item.total.toFixed(2)}</Text>,
  },
];

export function DataTableCustomCells() {
  return (
    <VStack className="w-full">
      <DataTable
        columns={columns}
        data={invoices}
        rowKey="id"
      />
    </VStack>
  );
}
