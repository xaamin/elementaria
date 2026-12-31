import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';
import {
  FileTextIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react-native';
import { useState } from 'react';

import {
  NavigationProvider,
  Sidebar,
  type NavGroup,
} from '@/components/ui/navigation';
import { Text } from '@/components/ui/text';

const groups: NavGroup[] = [
  {
    label: 'Tools',
    items: [
      { href: '/invoices', label: 'Invoices', icon: FileTextIcon },
      { href: '/customers', label: 'Customers', icon: UsersIcon },
      { href: '/inbox', label: 'Inbox', icon: InboxIcon, badge: 3 },
    ],
  },
  {
    label: 'Settings',
    items: [
      {
        href: '/settings',
        label: 'Settings',
        icon: SettingsIcon,
        disabled: true,
      },
    ],
  },
];

/** An app whose router is a piece of state: the route changes when it navigates */
function App({
  initial,
  variant,
}: {
  initial: string;
  variant?: 'mini' | 'expanded';
}) {
  const [pathname, setPathname] = useState(initial);

  return (
    <NavigationProvider value={{ pathname, navigate: setPathname }}>
      <Sidebar
        items={groups}
        variant={variant}
      />
      <Text>Route {pathname}</Text>
    </NavigationProvider>
  );
}

test('marks the item of the current route, also from one of its subroutes', async () => {
  await render(<App initial="/invoices/12" />);

  expect(screen.getByRole('button', { name: 'Invoices' })).toBeSelected();
  expect(screen.getByRole('button', { name: 'Customers' })).not.toBeSelected();
});

test('navigates with the adapter of the provider and marks the new route', async () => {
  const user = userEvent.setup();

  await render(<App initial="/invoices" />);

  await user.press(screen.getByRole('button', { name: 'Customers' }));

  expect(screen.getByText('Route /customers')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Customers' })).toBeSelected();
  expect(screen.getByRole('button', { name: 'Invoices' })).not.toBeSelected();
});

test('a disabled item does not navigate', async () => {
  const user = userEvent.setup();

  await render(<App initial="/invoices" />);

  await user.press(screen.getByRole('button', { name: 'Settings' }));

  expect(screen.getByText('Route /invoices')).toBeOnTheScreen();
});

test('announces the count of a badge with the name of the item', async () => {
  await render(<App initial="/invoices" />);

  expect(screen.getByRole('button', { name: 'Inbox, 3' })).toBeOnTheScreen();
  expect(screen.getByText('3')).toBeOnTheScreen();
});

test('mini shows only the icons and expanded the labels and the groups', async () => {
  const { rerender } = await render(<App initial="/invoices" />);

  expect(screen.queryByText('Invoices')).toBeNull();
  expect(screen.queryByText('Tools')).toBeNull();

  await rerender(
    <App
      initial="/invoices"
      variant="expanded"
    />,
  );

  expect(screen.getByText('Invoices')).toBeOnTheScreen();
  expect(screen.getByText('Tools')).toBeOnTheScreen();
});

test('activeHref and onNavigate win over the provider', async () => {
  const onNavigate = jest.fn();
  const navigate = jest.fn();
  const user = userEvent.setup();

  await render(
    <NavigationProvider value={{ pathname: '/invoices', navigate }}>
      <Sidebar
        items={groups}
        activeHref="/customers"
        onNavigate={onNavigate}
      />
    </NavigationProvider>,
  );

  expect(screen.getByRole('button', { name: 'Customers' })).toBeSelected();

  await user.press(screen.getByRole('button', { name: 'Invoices' }));

  expect(onNavigate).toHaveBeenCalledWith(
    '/invoices',
    expect.objectContaining({ label: 'Invoices' }),
  );
  expect(navigate).not.toHaveBeenCalled();
});

test('without a provider nothing is active and pressing does nothing', async () => {
  const user = userEvent.setup();

  await render(<Sidebar items={groups} />);

  await user.press(screen.getByRole('button', { name: 'Invoices' }));

  expect(screen.getByRole('button', { name: 'Invoices' })).not.toBeSelected();
});

test('renderItem draws the content with the state, and the item keeps navigating', async () => {
  const user = userEvent.setup();

  function Custom() {
    const [pathname, setPathname] = useState('/invoices');

    return (
      <NavigationProvider value={{ pathname, navigate: setPathname }}>
        <Sidebar
          items={groups}
          renderItem={(item, { active }) => (
            <Text>
              {active ? '● ' : '○ '}
              {item.label}
            </Text>
          )}
        />
      </NavigationProvider>
    );
  }

  await render(<Custom />);

  expect(screen.getByText('● Invoices')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Customers' }));

  expect(screen.getByText('● Customers')).toBeOnTheScreen();
  expect(screen.getByText('○ Invoices')).toBeOnTheScreen();
});

test('renders its header and footer', async () => {
  await render(
    <Sidebar
      items={groups}
      header={<Text>Logo</Text>}
      footer={<Text>Account</Text>}
    />,
  );

  expect(screen.getByText('Logo')).toBeOnTheScreen();
  expect(screen.getByText('Account')).toBeOnTheScreen();
});
