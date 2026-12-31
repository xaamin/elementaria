import { afterEach, expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import type { ViewProps } from 'react-native';

import { Box } from '@/components/ui/box';
import { Card } from '@/components/ui/card';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

const tipoProps = {
  accessible: true,
  accessibilityLabel: 'Tipo: Ingreso',
};

const estatusProps = {
  testID: 'estatus',
  accessibilityRole: 'status' as ViewProps['accessibilityRole'],
};

const hiddenCardProps = {
  testID: 'datos-fiscales',
  style: { display: 'none' as const },
  pointerEvents: 'none' as const,
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants' as const,
};

afterEach(() => {
  jest.restoreAllMocks();
});

test('web stacks expose React Native accessibility props as ARIA without DOM warnings', () => {
  const consoleError = jest.spyOn(console, 'error');

  render(
    <HStack>
      <VStack {...tipoProps}>
        <Text>Tipo</Text>
      </VStack>
      <Box {...estatusProps}>
        <Text>Vigente</Text>
      </Box>
    </HStack>,
  );

  expect(screen.getByLabelText('Tipo: Ingreso')).toBeTruthy();
  expect(screen.getByRole('status').textContent).toBe('Vigente');
  expect(screen.getByTestId('estatus')).toBe(screen.getByRole('status'));
  expect(consoleError).not.toHaveBeenCalled();
});

test('hidden web cards leave the accessibility tree and ignore the pointer', () => {
  const consoleError = jest.spyOn(console, 'error');

  render(
    <Card {...hiddenCardProps}>
      <Text>Datos fiscales del receptor</Text>
    </Card>,
  );

  const card = screen.getByTestId('datos-fiscales');

  expect(card.getAttribute('aria-hidden')).toBe('true');
  expect(card.style.pointerEvents).toBe('none');
  expect(card.style.display).toBe('none');
  expect(consoleError).not.toHaveBeenCalled();
});

test('web stacks keep explicit ARIA attributes over React Native props', () => {
  render(
    <VStack
      accessibilityLabel="Nombre nativo"
      accessibilityState={{ expanded: false }}
      aria-label="Nombre web"
      aria-expanded
    >
      <Text>Detalle</Text>
    </VStack>,
  );

  const group = screen.getByLabelText('Nombre web');

  expect(group.getAttribute('aria-expanded')).toBe('true');
  expect(screen.queryByLabelText('Nombre nativo')).toBeNull();
});

test('web text clamps numberOfLines and keeps selectable text without DOM warnings', () => {
  const consoleError = jest.spyOn(console, 'error');

  render(
    <>
      <Text
        testID="uuid"
        selectable
      >
        UUID: 7F3A
      </Text>
      <Text
        numberOfLines={2}
        selectable={false}
        accessibilityLabel="Razon social"
      >
        Organizacion con un nombre muy largo
      </Text>
    </>,
  );

  const uuid = screen.getByTestId('uuid');

  expect(uuid.textContent).toBe('UUID: 7F3A');
  expect(uuid.style.userSelect).toBe('text');

  const razonSocial = screen.getByLabelText('Razon social');

  expect(razonSocial.style.webkitLineClamp).toBe('2');
  expect(razonSocial.style.overflow).toBe('hidden');
  expect(razonSocial.style.userSelect).toBe('none');
  expect(consoleError).not.toHaveBeenCalled();
});

test('web text keeps an explicit style over the one derived from native props', () => {
  render(
    <Text
      testID="oculto"
      numberOfLines={1}
      style={{ display: 'none' }}
    >
      Oculto
    </Text>,
  );

  const text = screen.getByTestId('oculto');

  expect(text.style.display).toBe('none');
  expect(text.style.overflow).toBe('hidden');
});

test('web stacks report onLayout on mount and when ResizeObserver sees a new size', () => {
  const consoleError = jest.spyOn(console, 'error');

  let height = 80;

  jest
    .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
    .mockImplementation(() => height);
  jest
    .spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
    .mockImplementation(() => 320);

  // jsdom does not implement ResizeObserver.
  const observers: (() => void)[] = [];

  const disconnect = jest.fn();

  class FakeResizeObserver {
    constructor(callback: () => void) {
      observers.push(callback);
    }

    observe() {}

    unobserve() {}

    disconnect = disconnect;
  }

  const original = globalThis.ResizeObserver;

  globalThis.ResizeObserver =
    FakeResizeObserver as unknown as typeof ResizeObserver;

  const layouts: { width: number; height: number }[] = [];

  try {
    const { unmount } = render(
      <VStack
        testID="pie"
        onLayout={({ nativeEvent }) => {
          layouts.push({
            width: nativeEvent.layout.width,
            height: nativeEvent.layout.height,
          });
        }}
      >
        <Text>Guardar</Text>
      </VStack>,
    );

    expect(layouts).toEqual([{ width: 320, height: 80 }]);
    expect(screen.getByTestId('pie').hasAttribute('onLayout')).toBe(false);

    height = 120;
    observers.forEach((notify) => notify());

    // A notification without a size change is not reported again.
    observers.forEach((notify) => notify());

    expect(layouts).toEqual([
      { width: 320, height: 80 },
      { width: 320, height: 120 },
    ]);

    unmount();

    expect(disconnect).toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
  } finally {
    globalThis.ResizeObserver = original;
  }
});
