import { EmptyState } from '@/components/ui/empty-state';

export function EmptyStateBasic() {
  return (
    <EmptyState
      title="Sin facturas"
      description="Todavia no has emitido facturas este mes."
    />
  );
}
