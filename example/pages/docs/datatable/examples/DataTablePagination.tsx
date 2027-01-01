import { useState } from 'react';

import {
  DataTable,
  type Column,
  type PaginationChange,
} from '@/components/ui/datatable';
import { VStack } from '@/components/ui/vstack';

type City = { id: string; name: string; state: string };

const cities: City[] = [
  { id: 'gdl', name: 'Guadalajara', state: 'Jalisco' },
  { id: 'mty', name: 'Monterrey', state: 'Nuevo Leon' },
  { id: 'pue', name: 'Puebla', state: 'Puebla' },
  { id: 'qro', name: 'Queretaro', state: 'Queretaro' },
  { id: 'mer', name: 'Merida', state: 'Yucatan' },
];

const columns: Column<City>[] = [
  { name: 'Ciudad', dataKey: 'name' },
  { name: 'Estado', dataKey: 'state' },
];

export function DataTablePagination() {
  const [page, setPage] = useState(1);

  const [perPage, setPerPage] = useState(2);

  const rows = cities.slice((page - 1) * perPage, page * perPage);

  const changePage = ({ page, perPage }: PaginationChange) => {
    setPage(page);
    setPerPage(perPage);
  };

  return (
    <VStack className="w-full">
      <DataTable
        columns={columns}
        data={rows}
        rowKey="id"
        pagination={{
          count: rows.length,
          currentPage: page,
          perPage,
          perPageOptions: [2, 3, 5],
          perPageLabel: 'Ciudades por pagina',
          perPagePlaceholder: 'Por pagina',
          onPaginationChange: changePage,
        }}
      />
    </VStack>
  );
}
