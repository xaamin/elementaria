import { Slot } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';

import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { MenuIcon, MoonIcon, SunIcon } from '@/components/ui/icon';
import { NavDrawer, Sidebar } from '@/components/ui/navigation';
import type { NavGroup } from '@/components/ui/navigation';
import { ScrollView } from '@/components/ui/scroll-view';
import { UIThemeProvider } from '@/components/ui/theme';
import { VStack } from '@/components/ui/vstack';

import { DocsNavigationProvider } from './components/DocsNavigationProvider';
import { catalog } from './registry';

const sidebarItems: NavGroup[] = catalog.map(({ title, items }) => ({
  label: title,
  items: items.map(({ name, slug }) => ({
    label: name,
    href: `/docs/${slug}`,
  })),
}));

const TITLE = 'Elementaria';

export function DocsLayout() {
  const [dark, setDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isWeb = Platform.OS === 'web';

  const content = (
    <DocsNavigationProvider>
      <VStack className="h-full w-full bg-background-50">
        <HStack className="items-center justify-between border-b border-outline-100 px-4 py-2">
          <HStack className="items-center gap-2">
            <Box className="md:hidden">
              <Button
                size="sm"
                variant="ghost"
                icon
                accessibilityLabel="Abrir el menu"
                onPress={() => setIsMenuOpen(true)}
              >
                <Button.Icon as={MenuIcon} />
              </Button>
            </Box>

            <Heading size="sm">{TITLE}</Heading>
          </HStack>

          {isWeb && (
            <Button
              size="xs"
              variant="ghost"
              icon
              rounded
              accessibilityLabel={dark ? 'Modo claro' : 'Modo oscuro'}
              onPress={() => setDark((value) => !value)}
            >
              <Button.Icon as={dark ? SunIcon : MoonIcon} />
            </Button>
          )}
        </HStack>

        <HStack className="min-h-0 flex-1">
          <Box className="hidden h-full md:flex">
            <Sidebar
              variant="expanded"
              items={sidebarItems}
            />
          </Box>

          <ScrollView
            className="flex-1"
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
          >
            <VStack className="mx-auto w-full max-w-6xl p-4 md:p-10">
              <Slot />
            </VStack>
          </ScrollView>
        </HStack>
      </VStack>

      <NavDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        title={TITLE}
        groups={sidebarItems}
        showGroupLabels
      />
    </DocsNavigationProvider>
  );

  // The nested provider would also change the global `Appearance` on native.
  if (!isWeb) {
    return content;
  }

  return (
    <UIThemeProvider mode={dark ? 'dark' : 'light'}>{content}</UIThemeProvider>
  );
}
