import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileTextIcon, UsersIcon } from 'lucide-react-native';
import { useState } from 'react';

import {
  NavigationProvider,
  Sidebar,
  TabBar,
  type NavItem,
} from '@/components/ui/navigation';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);
// The package entry is ESM-only and Jest does not transform it; its CommonJS
// build keeps the real animation components.
jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

const items: NavItem[] = [
  { href: '/invoices', label: 'Invoices', icon: FileTextIcon },
  { href: '/customers', label: 'Customers', icon: UsersIcon },
];

function App() {
  const [pathname, setPathname] = useState('/invoices');

  return (
    <OverlayProvider>
      <NavigationProvider value={{ pathname, navigate: setPathname }}>
        <Sidebar
          variant="expanded"
          items={[{ items }]}
          renderItem={(item, { active, hovered }) => (
            <span>
              {item.label}
              {active ? ' (current)' : ''}
              {hovered ? ' (hover)' : ''}
            </span>
          )}
        />
        <TabBar items={items} />
      </NavigationProvider>
    </OverlayProvider>
  );
}

test('the sidebar items are selectable buttons that know when the pointer is over them', async () => {
  const user = userEvent.setup();

  render(<App />);

  const customers = screen.getByRole('button', { name: 'Customers' });

  expect(
    screen
      .getByRole('button', { name: 'Invoices' })
      .getAttribute('aria-selected'),
  ).toBe('true');

  await user.hover(customers);

  expect(screen.getByText('Customers (hover)')).toBeTruthy();

  await user.click(customers);

  expect(screen.getByText('Customers (current) (hover)')).toBeTruthy();
  expect(
    screen.getByRole('tab', { name: 'Customers', selected: true }),
  ).toBeTruthy();
});

test('the tab bar is a tablist of tabs', () => {
  render(<App />);

  expect(screen.getByRole('tablist')).toBeTruthy();
  expect(screen.getAllByRole('tab')).toHaveLength(2);
});

test('the mini sidebar shows the name of an icon when the pointer is over it, and it still navigates', async () => {
  const onNavigate = jest.fn();
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <Sidebar
        items={[{ items }]}
        activeHref="/invoices"
        onNavigate={onNavigate}
      />
    </OverlayProvider>,
  );

  const customers = screen.getByRole('button', { name: 'Customers' });

  expect(screen.queryByText('Customers')).toBeNull();

  await user.hover(customers);

  expect(
    await screen.findByRole('button', {
      name: 'Customers',
      description: 'Customers',
    }),
  ).toBeTruthy();

  await user.click(customers);

  expect(onNavigate).toHaveBeenCalledWith(
    '/customers',
    expect.objectContaining({ label: 'Customers' }),
  );
});
