import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { ChevronRightIcon, InfoIcon, SettingsIcon } from '@/components/ui/icon';
import { PanelOptions } from '@/components/ui/panel-options';

const options = [
  { iconName: InfoIcon, subText: 'Informacion', endIcon: ChevronRightIcon },
  { iconName: SettingsIcon, subText: 'Ajustes', endIcon: ChevronRightIcon },
];

test('shows the title and the text of every option', async () => {
  await render(
    <PanelOptions
      title="Preferencias"
      options={options}
    />,
  );

  expect(
    screen.getByRole('header', { name: 'Preferencias' }),
  ).toBeOnTheScreen();
  expect(screen.getByText('Informacion')).toBeOnTheScreen();
  expect(screen.getByText('Ajustes')).toBeOnTheScreen();
});

test('is an informative panel without actions or title by default', async () => {
  await render(<PanelOptions options={options} />);

  expect(screen.queryByRole('header')).not.toBeOnTheScreen();
  expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  expect(screen.getByText('Informacion')).toBeOnTheScreen();
});
