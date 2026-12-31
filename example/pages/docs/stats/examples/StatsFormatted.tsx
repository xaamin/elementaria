import { Stats } from '@/components/ui/stats';

const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
});

const percent = new Intl.NumberFormat('es-MX', { style: 'percent' });

export function StatsFormatted() {
  return (
    <Stats
      data={[
        { label: 'Ventas', value: currency.format(84300) },
        { label: 'Por cobrar', value: currency.format(12450.5) },
        { label: 'Cobranza', value: percent.format(0.85) },
      ]}
    />
  );
}
