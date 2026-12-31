import {
  ChartColumnIcon,
  FileTextIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react-native';
import { useState } from 'react';

import { TabBar } from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

/** Four destinations in three tabs: the one left over goes to «Mas» with the rest */
export function TabBarMore() {
  const [pathname, setPathname] = useState('/facturas');

  return (
    <VStack className="w-full max-w-[400px] gap-2 self-center">
      <Text className="text-sm text-typography-500">Ruta: {pathname}</Text>
      <TabBar
        activeHref={pathname}
        onNavigate={setPathname}
        maxItems={3}
        moreLabel="Mas"
        items={[
          { href: '/facturas', label: 'Facturas', icon: FileTextIcon },
          { href: '/clientes', label: 'Clientes', icon: UsersIcon },
          { href: '/buzon', label: 'Buzon', icon: InboxIcon, badge: 3 },
        ]}
        more={[
          { items: [{ href: '/uso', label: 'Uso', icon: ChartColumnIcon }] },
          {
            items: [{ href: '/ajustes', label: 'Ajustes', icon: SettingsIcon }],
          },
        ]}
      />
    </VStack>
  );
}
