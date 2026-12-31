import { FileTextIcon, UsersIcon } from 'lucide-react-native';
import { useState } from 'react';

import { NavigationProvider, Sidebar } from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

/** Without a router: the route is a piece of state and navigating changes it */
export function NavigationAdapter() {
  const [pathname, setPathname] = useState('/facturas/12');

  return (
    <NavigationProvider value={{ pathname, navigate: setPathname }}>
      <VStack className="h-48 gap-2">
        <Text className="text-sm text-typography-500">Ruta: {pathname}</Text>
        <Sidebar
          variant="expanded"
          items={[
            {
              items: [
                { href: '/facturas', label: 'Facturas', icon: FileTextIcon },
                { href: '/clientes', label: 'Clientes', icon: UsersIcon },
              ],
            },
          ]}
        />
      </VStack>
    </NavigationProvider>
  );
}
