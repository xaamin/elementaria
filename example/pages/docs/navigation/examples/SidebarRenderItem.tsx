import { FileTextIcon, UsersIcon } from 'lucide-react-native';
import { useState } from 'react';

import { cn } from '@/components/cn';
import { HStack } from '@/components/ui/hstack';
import { Icon } from '@/components/ui/icon';
import { Sidebar } from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

/** Its own item: a bar on the left while active; navigation and accessibility stay */
export function SidebarRenderItem() {
  const [pathname, setPathname] = useState('/facturas');

  return (
    <VStack className="h-40">
      <Sidebar
        variant="expanded"
        activeHref={pathname}
        onNavigate={setPathname}
        items={[
          {
            items: [
              { href: '/facturas', label: 'Facturas', icon: FileTextIcon },
              { href: '/clientes', label: 'Clientes', icon: UsersIcon },
            ],
          },
        ]}
        classNames={{ item: { base: 'px-0', active: 'bg-transparent' } }}
        renderItem={(item, { active, hovered }) => (
          <HStack className="flex-1 items-center gap-3">
            <VStack
              className={cn('h-6 w-1 rounded-full', {
                'bg-primary-600': active,
              })}
            />
            {!!item.icon && (
              <Icon
                as={item.icon}
                className={cn('text-typography-500', {
                  'text-primary-600': active || hovered,
                })}
              />
            )}
            <Text
              className={cn('text-typography-700', {
                'font-semibold text-typography-900': active,
              })}
            >
              {item.label}
            </Text>
          </HStack>
        )}
      />
    </VStack>
  );
}
