import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import {
  act,
  render,
  renderHook,
  screen,
  userEvent,
} from '@testing-library/react-native';
import type { PropsWithChildren } from 'react';

import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { Text } from '@/components/ui/text';
import { ToasterProvider, useToaster } from '@/components/ui/toaster';
import type { ToastOptions } from '@/components/ui/toaster';
import { UIProviders } from '@/testing/UIProviders';

const Providers = ({ children }: PropsWithChildren) => (
  <OverlayProvider>
    <ToasterProvider>{children}</ToasterProvider>
  </OverlayProvider>
);

/** A button that shows each notification */
const Notify = ({ toasts }: { toasts: ToastOptions[] }) => {
  const { show } = useToaster();

  return (
    <Button onPress={() => toasts.forEach((toast) => show(toast))}>
      Notify
    </Button>
  );
};

const user = () => userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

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

test('shows a notification and takes it away when its time runs out', async () => {
  await render(
    <Notify toasts={[{ title: 'Saved', description: 'The limit is set.' }]} />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));

  expect(screen.getByText('Saved')).toBeOnTheScreen();
  expect(screen.getByText('The limit is set.')).toBeOnTheScreen();

  await wait(4000);
  await wait(500);

  expect(screen.queryByText('Saved')).not.toBeOnTheScreen();
});

test('keeps an error until the user closes it and shows its detail in a modal', async () => {
  const onDismiss = jest.fn();

  await render(
    <Notify
      toasts={[
        {
          title: "We couldn't save",
          variant: 'danger',
          detail: <Text>The name is taken.</Text>,
          onDismiss,
        },
      ]}
    />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));

  await wait(30000);

  expect(screen.getByText("We couldn't save")).toBeOnTheScreen();

  await user().press(screen.getByRole('button', { name: 'View details' }));

  expect(await screen.findByText('The name is taken.')).toBeOnTheScreen();

  await user().press(screen.getAllByRole('button', { name: 'Close' }).at(-1)!);

  await wait(500);

  expect(screen.queryByText('The name is taken.')).not.toBeOnTheScreen();
  expect(screen.getByText("We couldn't save")).toBeOnTheScreen();

  await user().press(screen.getByRole('button', { name: 'Close' }));

  await wait(500);

  expect(screen.queryByText("We couldn't save")).not.toBeOnTheScreen();
  expect(onDismiss).toHaveBeenCalledTimes(1);
});

test('runs the action of a notification and closes it', async () => {
  const onRetry = jest.fn();

  await render(
    <Notify
      toasts={[
        {
          title: 'Upload failed',
          variant: 'warning',
          action: { label: 'Retry', onPress: onRetry },
        },
      ]}
    />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));
  await user().press(screen.getByRole('button', { name: 'Retry' }));

  await wait(500);

  expect(onRetry).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('Upload failed')).not.toBeOnTheScreen();
});

test('offers one button per action', async () => {
  const onExcel = jest.fn();

  await render(
    <Notify
      toasts={[
        {
          title: 'Export ready',
          actions: [
            { label: 'Download Excel', onPress: onExcel },
            { label: 'Download XML', onPress: jest.fn() },
          ],
        },
      ]}
    />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));

  expect(
    screen.getByRole('button', { name: 'Download XML' }),
  ).toBeOnTheScreen();

  await user().press(screen.getByRole('button', { name: 'Download Excel' }));

  expect(onExcel).toHaveBeenCalledTimes(1);
});

test('spreads a stack with the first tap and closes the card with the next one', async () => {
  await render(
    <Notify
      toasts={[
        { title: 'First', duration: null },
        { title: 'Second', duration: null },
      ]}
    />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));

  await user().press(screen.getByText('Second'));
  await wait(500);

  expect(screen.getByText('Second')).toBeOnTheScreen();

  await user().press(screen.getByText('Second'));
  await wait(500);

  expect(screen.queryByText('Second')).not.toBeOnTheScreen();
  expect(screen.getByText('First')).toBeOnTheScreen();
});

test('replaces a notification shown with the same id', async () => {
  await render(
    <Notify
      toasts={[
        { id: 'export', title: 'Exporting', duration: null },
        { id: 'export', title: 'Export ready', duration: null },
      ]}
    />,
    { wrapper: Providers },
  );

  await user().press(screen.getByRole('button', { name: 'Notify' }));

  expect(screen.queryByText('Exporting')).not.toBeOnTheScreen();
  expect(screen.getByText('Export ready')).toBeOnTheScreen();
});

test('notifies from inside a drawer, which renders apart from the app', async () => {
  await render(
    <Drawer
      isOpen
      onClose={jest.fn()}
    >
      <Drawer.Body>
        <Notify toasts={[{ title: 'Saved from the drawer' }]} />
      </Drawer.Body>
    </Drawer>,
    { wrapper: UIProviders },
  );

  await user().press(await screen.findByRole('button', { name: 'Notify' }));

  expect(screen.getByText('Saved from the drawer')).toBeOnTheScreen();
});

test('asks for its provider', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => undefined);

  await expect(renderHook(() => useToaster())).rejects.toThrow(
    /ToasterProvider/,
  );

  jest.restoreAllMocks();
});
