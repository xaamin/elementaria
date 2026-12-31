import { EmptyState } from '@/components/ui/empty-state';

export function EmptyStateCompact() {
  return (
    <EmptyState
      description="No hay movimientos pendientes."
      alt="Bandeja vacia"
      imageClassName="max-w-[120px]"
    />
  );
}
