import { BellIcon, Icon, SettingsIcon } from '@/components/ui/icon';
import { Tabs } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TabsWithIcons() {
  return (
    <VStack className="w-full">
      <Tabs
        activeTab="settings"
        tabs={[
          {
            tabKey: 'settings',
            label: 'Configuracion',
            leftIcon: (
              <Icon
                as={SettingsIcon}
                size="sm"
              />
            ),
            content: <Text className="p-4">Preferencias de la cuenta.</Text>,
          },
          {
            tabKey: 'alerts',
            label: 'Avisos',
            leftIcon: (
              <Icon
                as={BellIcon}
                size="sm"
              />
            ),
            content: <Text className="p-4">Notificaciones por correo.</Text>,
          },
        ]}
      />
    </VStack>
  );
}
