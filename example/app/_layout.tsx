import 'react-native-gesture-handler';

import { Stack } from 'expo-router';

import 'react-native-reanimated';

import { useColorScheme } from '@/components/hooks/useColorScheme';
import { UIThemeProvider } from '@/components/ui/theme';
import { ToasterProvider } from '@/components/ui/toaster';

import '@/global.css';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    // Por fuera del tema: drawers y modales también usan `useToaster`
    <ToasterProvider>
      <UIThemeProvider mode={colorScheme === 'dark' ? 'dark' : 'light'}>
        <Stack screenOptions={{ headerShown: false }} />
      </UIThemeProvider>
    </ToasterProvider>
  );
}
