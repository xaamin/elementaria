import { DataTable, type Column } from '@/components/ui/datatable';
import { VStack } from '@/components/ui/vstack';

type Product = { id: string; name: string; sku: string; stock: number };

const products: Product[] = [
  { id: '1', name: 'Cuaderno', sku: 'CUA-001', stock: 30 },
  { id: '2', name: 'Lapiz', sku: 'LAP-002', stock: 120 },
  { id: '3', name: 'Carpeta', sku: 'CAR-003', stock: 18 },
];

const columns: Column<Product>[] = [
  { name: 'Producto', dataKey: 'name' },
  { name: 'SKU', dataKey: 'sku' },
  { name: 'Existencias', dataKey: 'stock' },
];

export function DataTableBasic() {
  return (
    <VStack className="w-full">
      <DataTable
        columns={columns}
        data={products}
        rowKey="id"
        stripped
      />
    </VStack>
  );
}
