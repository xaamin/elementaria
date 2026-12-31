import { usePathname, useRouter, type Href } from 'expo-router';
import type { PropsWithChildren } from 'react';

import { NavigationProvider } from '@/components/ui/navigation';

/** Conecta `Sidebar` y `NavDrawer` con Expo Router */
export function DocsNavigationProvider({ children }: PropsWithChildren) {
  const pathname = usePathname();

  const { navigate } = useRouter();

  return (
    <NavigationProvider
      value={{ pathname, navigate: (href) => navigate(href as Href) }}
    >
      {children}
    </NavigationProvider>
  );
}
