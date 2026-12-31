import { Heading } from '@/components/ui/heading';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';

export function ScrollViewContent() {
  return (
    <ScrollView
      className="h-48 w-72 rounded-lg bg-background-50"
      contentContainerStyle={{ padding: 16, gap: 12 }}
    >
      <Heading size="sm">Terminos del servicio</Heading>
      <Text size="sm">
        El servicio permite emitir comprobantes y consultar su estado desde
        cualquier dispositivo.
      </Text>
      <Text size="sm">
        Los datos fiscales se conservan durante el periodo que exige la
        normativa vigente.
      </Text>
      <Text size="sm">
        Puedes cancelar la suscripcion en cualquier momento desde la
        configuracion de la cuenta.
      </Text>
    </ScrollView>
  );
}
