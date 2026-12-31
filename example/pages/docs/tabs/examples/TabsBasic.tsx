import { Tabs } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TabsBasic() {
  return (
    <VStack className="w-full">
      <Tabs
        activeTab="general"
        tabs={[
          {
            tabKey: 'general',
            label: 'General',
            content: <Text className="p-4">Datos generales del cliente.</Text>,
          },
          {
            tabKey: 'billing',
            label: 'Facturacion',
            content: <Text className="p-4">Regimen fiscal y uso de CFDI.</Text>,
          },
          {
            tabKey: 'history',
            label: 'Historial',
            content: <Text className="p-4">Ultimos movimientos.</Text>,
          },
        ]}
      />
    </VStack>
  );
}
