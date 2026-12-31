import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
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
  TabBar,
  type NavGroup,
  type NavItem,
} from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';

const tabs: NavItem[] = [
  { href: '/invoices', label: 'Invoices', icon: FileTextIcon },
  { href: '/customers', label: 'Customers', icon: UsersIcon },
  { href: '/inbox', label: 'Inbox', icon: InboxIcon },
];

const more: NavGroup[] = [
  { items: [{ href: '/usage', label: 'Usage', icon: ChartColumnIcon }] },
  { items: [{ href: '/settings', label: 'Settings', icon: SettingsIcon }] },
];

function App({
  initial = '/invoices',
  maxItems,
  withMore = true,
}: {
  initial?: string;
  maxItems?: number;
  withMore?: boolean;
}) {
  const [pathname, setPathname] = useState(initial);

  return (
    <OverlayProvider>
      <NavigationProvider value={{ pathname, navigate: setPathname }}>
        <TabBar
          items={tabs}
          more={withMore ? more : undefined}
          maxItems={maxItems}
        />
        <Text>Route {pathname}</Text>
      </NavigationProvider>
    </OverlayProvider>
  );
}

test('pressing a tab opens its route and selects it', async () => {
  const user = userEvent.setup();

  await render(<App />);

  expect(screen.getByRole('tab', { name: 'Invoices' })).toBeSelected();

  await user.press(screen.getByRole('tab', { name: 'Customers' }));

  expect(screen.getByText('Route /customers')).toBeOnTheScreen();
  expect(screen.getByRole('tab', { name: 'Customers' })).toBeSelected();
});

test('«More» opens the rest in a drawer; choosing one navigates and closes it', async () => {
  const user = userEvent.setup();

  await render(<App />);

  await user.press(screen.getByRole('tab', { name: 'More' }));
  await user.press(await screen.findByRole('button', { name: 'Usage' }));

  expect(screen.getByText('Route /usage')).toBeOnTheScreen();
  await waitFor(() => {
    expect(screen.queryByRole('button', { name: 'Usage' })).toBeNull();
  });
  // A route of the drawer selects «More»
  expect(screen.getByRole('tab', { name: 'More' })).toBeSelected();
});

test('without the rest there is no «More»', async () => {
  await render(<App withMore={false} />);

  expect(screen.queryByRole('tab', { name: 'More' })).toBeNull();
});

test('maxItems sends the tabs left over to the drawer of «More»', async () => {
  const user = userEvent.setup();

  await render(<App maxItems={3} />);

  expect(screen.getByRole('tab', { name: 'Customers' })).toBeOnTheScreen();
  expect(screen.queryByRole('tab', { name: 'Inbox' })).toBeNull();

  await user.press(screen.getByRole('tab', { name: 'More' }));

  expect(
    await screen.findByRole('button', { name: 'Inbox' }),
  ).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Usage' })).toBeOnTheScreen();
});

test('takes the text of «More» from its props', async () => {
  await render(
    <OverlayProvider>
      <TabBar
        items={tabs}
        more={more}
        moreLabel="Más"
      />
    </OverlayProvider>,
  );

  expect(screen.getByRole('tab', { name: 'Más' })).toBeOnTheScreen();
});
