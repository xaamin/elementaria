import { Stats } from '@/components/ui/stats';

export function StatsBasic() {
  return (
    <Stats
      data={[
        { label: 'Facturas', value: 48 },
        { label: 'Pagadas', value: 31 },
        { label: 'Pendientes', value: 17 },
      ]}
    />
  );
}
