import { afterEach, expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';
import * as WebBrowser from 'expo-web-browser';
import { Linking } from 'react-native';

import { ExternalLink, Link } from '@/components/ui/link';

// Opening URLs leaves the app: Linking and the in-app browser are the
// external boundaries observed by these tests.
jest.mock('expo-web-browser', () => ({
  openBrowserAsync: jest.fn(() => Promise.resolve({ type: 'opened' })),
}));

afterEach(() => {
  jest.restoreAllMocks();
});

test('a text link opens its href', async () => {
  const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  const user = userEvent.setup();

  await render(<Link href="https://begrande.mx">Sitio</Link>);

  await user.press(screen.getByRole('link', { name: 'Sitio' }));

  expect(openURL).toHaveBeenCalledWith('https://begrande.mx');
});

test('a text link accepts the to alias as destination', async () => {
  const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  const user = userEvent.setup();

  await render(<Link to="https://begrande.mx/ayuda">Ayuda</Link>);

  await user.press(screen.getByRole('link', { name: 'Ayuda' }));

  expect(openURL).toHaveBeenCalledWith('https://begrande.mx/ayuda');
});

// Documented limitation: with element children the destination is dropped.
test('a link with element children does not open its href', async () => {
  const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  const user = userEvent.setup();

  await render(
    <Link href="https://begrande.mx">
      <Link.Text>Sitio</Link.Text>
    </Link>,
  );

  await user.press(screen.getByRole('link', { name: 'Sitio' }));

  expect(openURL).not.toHaveBeenCalled();
});

// The simulated press event does not record preventDefault, so Expo Router
// still falls back to Linking here; only the in-app browser is asserted.
test('an external link opens the in-app browser on native', async () => {
  jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);

  const user = userEvent.setup();

  await render(<ExternalLink href="https://sat.gob.mx">SAT</ExternalLink>);

  await user.press(screen.getByRole('link', { name: 'SAT' }));

  expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(
    'https://sat.gob.mx',
  );
});
