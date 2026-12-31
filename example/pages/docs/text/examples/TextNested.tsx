import { Text } from '@/components/ui/text';

export function TextNested() {
  return (
    <Text className="max-w-md">
      La factura <Text bold>A-1024</Text> vence el{' '}
      <Text className="text-error-600">15 de marzo</Text>. Puedes registrar el
      pago desde el detalle del comprobante.
    </Text>
  );
}
