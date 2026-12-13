import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import {
  GluestackUIProvider,
  type ModeType,
} from '@/components/z/gluestack-ui-provider';

import { ToasterProvider } from '../toaster/ToasterProvider';

export type UIThemeProviderProps = {
  mode?: ModeType;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Proveedor de tema de la aplicación. Envuelve al de `components/z`, que
 * fija el esquema de color con `Appearance`; las variables de la paleta v3 y
 * los tokens de las plantillas se declaran en `global.css`. Monta también
 * `ToasterProvider` (las notificaciones de `useToaster`).
 */
export function UIThemeProvider({
  mode = 'light',
  children,
  style,
}: UIThemeProviderProps) {
  return (
    // Outside: Gluestack renders drawers and modals next to its children, and
    // they must reach `useToaster` too
    <ToasterProvider>
      <GluestackUIProvider
        mode={mode}
        style={style}
      >
        {children}
      </GluestackUIProvider>
    </ToasterProvider>
  );
}
