import { EmptyState } from '@/components/ui/empty-state';

export function EmptyStateMultiline() {
  return (
    <EmptyState
      title="Sin resultados"
      description={[
        'No encontramos clientes con ese filtro.',
        'Prueba con otro nombre o RFC.',
      ]}
    />
  );
}
