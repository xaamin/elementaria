import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import type { PropsWithChildren } from 'react';

import { ToasterProvider } from '@/components/ui/toaster';

/**
 * Los proveedores que monta `app/_layout.tsx`, sin el tema: los toasts de
 * `useToaster` y, por dentro, los overlays (modales, drawers, menús). Úsalo
 * como `wrapper` de `render` en las pruebas que notifican con toasts
 */
export const UIProviders = ({ children }: PropsWithChildren) => (
  <ToasterProvider>
    <OverlayProvider>{children}</OverlayProvider>
  </ToasterProvider>
);
