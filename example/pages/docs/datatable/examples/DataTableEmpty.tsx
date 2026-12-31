import { DataTable, type Column } from '@/components/ui/datatable';
import { EmptyState } from '@/components/ui/empty-state';
import { VStack } from '@/components/ui/vstack';

type Customer = { id: string; name: string; email: string };

const columns: Column<Customer>[] = [
  { name: 'Nombre', dataKey: 'name' },
  { name: 'Correo', dataKey: 'email' },
];

export function DataTableEmpty() {
  return (
    <VStack className="w-full">
      <DataTable
        columns={columns}
        data={[]}
        empty={
          <EmptyState
            title="Sin clientes"
            description="Registra un cliente para verlo en esta lista."
            imageClassName="max-w-[120px]"
          />
        }
      />
    </VStack>
  );
}
