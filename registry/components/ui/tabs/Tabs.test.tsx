import { expect, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Tabs, type Tab } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';

const tabs: Tab[] = [
  { tabKey: 'general', label: 'General', content: <Text>Panel general</Text> },
  { tabKey: 'detalle', label: 'Detalle', content: <Text>Panel detalle</Text> },
];

test('shows the panel of the initial tab only', async () => {
  await render(
    <Tabs
      tabs={tabs}
      activeTab="general"
    />,
  );

  expect(screen.getByRole('tab', { name: 'General' })).toBeSelected();
  expect(screen.getByRole('tab', { name: 'Detalle' })).not.toBeSelected();
  expect(screen.getByText('Panel general')).toBeOnTheScreen();
  expect(screen.queryByText('Panel detalle')).not.toBeOnTheScreen();
});

test('pressing a tab label switches to its panel', async () => {
  const user = userEvent.setup();

  await render(
    <Tabs
      tabs={tabs}
      activeTab="general"
    />,
  );

  await user.press(screen.getByRole('tab', { name: 'Detalle' }));

  expect(screen.getByRole('tab', { name: 'Detalle' })).toBeSelected();
  expect(screen.getByText('Panel detalle')).toBeOnTheScreen();
  expect(screen.queryByText('Panel general')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('tab', { name: 'General' }));

  expect(screen.getByText('Panel general')).toBeOnTheScreen();
  expect(screen.queryByText('Panel detalle')).not.toBeOnTheScreen();
});

test('without an initial tab no panel is shown until a tab is pressed', async () => {
  const user = userEvent.setup();

  await render(<Tabs tabs={tabs} />);

  expect(screen.queryByText('Panel general')).not.toBeOnTheScreen();
  expect(screen.queryByText('Panel detalle')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('tab', { name: 'Detalle' }));

  expect(screen.getByText('Panel detalle')).toBeOnTheScreen();
});

test('a new active tab from the consumer replaces the selected panel', async () => {
  const user = userEvent.setup();

  await render(
    <Tabs
      tabs={tabs}
      activeTab="general"
    />,
  );

  await user.press(screen.getByRole('tab', { name: 'Detalle' }));
  await screen.rerender(
    <Tabs
      tabs={tabs}
      activeTab="general"
    />,
  );

  expect(screen.getByText('Panel detalle')).toBeOnTheScreen();

  await screen.rerender(
    <Tabs
      tabs={tabs}
      activeTab="detalle"
    />,
  );
  await screen.rerender(
    <Tabs
      tabs={tabs}
      activeTab="general"
    />,
  );

  expect(screen.getByText('Panel general')).toBeOnTheScreen();
  expect(screen.queryByText('Panel detalle')).not.toBeOnTheScreen();
});
