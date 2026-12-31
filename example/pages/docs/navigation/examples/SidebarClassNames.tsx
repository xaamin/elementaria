import {
  FileTextIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react-native';
import { useState } from 'react';

import { Icon } from '@/components/ui/icon';
import { Sidebar } from '@/components/ui/navigation';
import { VStack } from '@/components/ui/vstack';

/** A dark rail: classes per part and per state, and one item with its own */
export function SidebarClassNames() {
  const [pathname, setPathname] = useState('/facturas');

  return (
    <VStack className="h-72">
      <Sidebar
        activeHref={pathname}
        onNavigate={setPathname}
        items={[
          {
            items: [
              { href: '/facturas', label: 'Facturas', icon: FileTextIcon },
              { href: '/clientes', label: 'Clientes', icon: UsersIcon },
              {
                href: '/buzon',
                label: 'Buzon',
                icon: InboxIcon,
                badge: 12,
                classNames: { item: { active: 'bg-amber-500' } },
              },
            ],
          },
        ]}
        classNames={{
          root: 'w-20 bg-slate-900 border-slate-800',
          item: {
            base: 'rounded-full',
            hover: 'bg-slate-800',
            pressed: 'bg-slate-700',
            active: 'bg-emerald-600',
          },
          icon: { base: 'text-slate-400', active: 'text-white' },
          badge: 'bg-amber-500',
          footer: 'border-t border-slate-800',
        }}
        footer={
          <Icon
            as={SettingsIcon}
            className="text-slate-400"
          />
        }
      />
    </VStack>
  );
}
