import { beforeEach, expect, jest, test } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DocsLayout } from './DocsLayout';

const mockNavigate = jest.fn();

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

jest.mock('expo-router', () => ({
  Slot: () => null,
  usePathname: () => '/docs/button',
  useRouter: () => ({ navigate: mockNavigate }),
}));

beforeEach(() => {
  mockNavigate.mockClear();
});

test('en el teléfono, el menú abre el catálogo y lleva al componente elegido', async () => {
  const user = userEvent.setup();

  render(<DocsLayout />);

  await user.click(screen.getByRole('button', { name: 'Abrir el menu' }));

  const drawer = within(await screen.findByRole('dialog'));

  await user.click(drawer.getByText('Dropdown'));

  expect(mockNavigate).toHaveBeenCalledWith('/docs/dropdown');
});
