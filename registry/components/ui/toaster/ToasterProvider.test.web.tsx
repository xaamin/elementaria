import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { PropsWithChildren } from 'react';

import { Button } from '@/components/ui/button';
import { ToasterProvider, useToaster } from '@/components/ui/toaster';
import type { ToastOptions } from '@/components/ui/toaster';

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

const Providers = ({ children }: PropsWithChildren) => (
  <OverlayProvider>
    <ToasterProvider>{children}</ToasterProvider>
  </OverlayProvider>
);

const Notify = ({ toasts }: { toasts: ToastOptions[] }) => {
  const { show } = useToaster();

  return (
    <Button onPress={() => toasts.forEach((toast) => show(toast))}>
      Notify
    </Button>
  );
};

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

const wait = (ms: number) =>
  act(async () => {
    jest.advanceTimersByTime(ms);
  });

test('stops the time of the stack while the pointer is over it', async () => {
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  render(<Notify toasts={[{ title: 'Saved' }, { title: 'Sent' }]} />, {
    wrapper: Providers,
  });

  await user.click(screen.getByRole('button', { name: 'Notify' }));

  await user.hover(screen.getByText('Sent'));
  await wait(10000);

  expect(screen.getByText('Saved')).toBeTruthy();
  expect(screen.getByText('Sent')).toBeTruthy();

  await user.unhover(screen.getByText('Sent'));
  await wait(4500);

  expect(screen.queryByText('Saved')).toBeNull();
  expect(screen.queryByText('Sent')).toBeNull();
});

test('takes a card out of the stack when the user clicks it', async () => {
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  render(
    <Notify
      toasts={[
        { title: 'Saved', duration: null },
        { title: 'Sent', duration: null },
      ]}
    />,
    { wrapper: Providers },
  );

  await user.click(screen.getByRole('button', { name: 'Notify' }));
  await user.click(screen.getByText('Sent'));
  await wait(500);

  expect(screen.queryByText('Sent')).toBeNull();
  expect(screen.getByText('Saved')).toBeTruthy();
});

test('announces errors as alerts and the rest as status', async () => {
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  render(
    <Notify
      toasts={[
        { title: 'Saved' },
        { title: "We couldn't save", variant: 'danger' },
      ]}
    />,
    { wrapper: Providers },
  );

  await user.click(screen.getByRole('button', { name: 'Notify' }));

  expect(screen.getByRole('alert').textContent).toContain("We couldn't save");
  expect(screen.getByRole('status').textContent).toContain('Saved');
});
