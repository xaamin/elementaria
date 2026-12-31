import {
  ChartColumnIcon,
  FileTextIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react-native';
import { useState } from 'react';

import {
  NavigationProvider,
  Sidebar,
  TabBar,
  type NavSize,
  type NavTone,
} from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export type NavigationPlaygroundComponent =
  'sidebar-mini' | 'sidebar-expanded' | 'tabbar';

export interface NavigationPlaygroundProps {
  component: NavigationPlaygroundComponent;
  tone?: NavTone;
  size?: NavSize;
  showLabels?: boolean;
}

const tools = [
  { href: '/facturas', label: 'Facturas', icon: FileTextIcon },
  { href: '/clientes', label: 'Clientes', icon: UsersIcon },
  { href: '/buzon', label: 'Buzon', icon: InboxIcon, badge: 3 },
];

const rest = [
  { href: '/uso', label: 'Uso', icon: ChartColumnIcon },
  { href: '/ajustes', label: 'Ajustes', icon: SettingsIcon },
];

export function NavigationPlayground({
  component,
  tone,
  size,
  showLabels,
}: NavigationPlaygroundProps) {
  const [pathname, setPathname] = useState('/facturas');

  return (
    <NavigationProvider value={{ pathname, navigate: setPathname }}>
      <VStack className="h-80 w-full gap-2">
        <Text className="text-sm text-typography-500">Ruta: {pathname}</Text>
        {component !== 'tabbar' && (
          <Sidebar
            variant={component === 'sidebar-mini' ? 'mini' : 'expanded'}
            items={[
              { label: 'Herramientas', items: tools },
              { label: 'Ajustes', items: rest },
            ]}
            tone={tone}
            size={size}
          />
        )}
        {component === 'tabbar' && (
          <VStack className="mt-auto w-full max-w-[400px] self-center">
            <TabBar
              items={tools}
              more={[{ items: rest }]}
              moreLabel="Mas"
              tone={tone}
              size={size}
              showLabels={showLabels}
            />
          </VStack>
        )}
      </VStack>
    </NavigationProvider>
  );
}
