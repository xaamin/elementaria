import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import { Text } from 'react-native';

import { UIThemeProvider } from '@/components/ui/theme';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build (the icons of the toasts) asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

test('renders its children and applies the requested mode to the document', () => {
  const { rerender } = render(
    <UIThemeProvider mode="dark">
      <Text>Contenido</Text>
    </UIThemeProvider>,
  );

  expect(screen.getByText('Contenido')).toBeTruthy();
  expect(document.documentElement.classList.contains('dark')).toBe(true);

  rerender(
    <UIThemeProvider mode="light">
      <Text>Contenido</Text>
    </UIThemeProvider>,
  );

  expect(document.documentElement.classList.contains('light')).toBe(true);
  expect(document.documentElement.classList.contains('dark')).toBe(false);
});

test('a nested provider restores the outer mode when it unmounts', () => {
  const { rerender } = render(
    <UIThemeProvider mode="light">
      <Text>Inicio</Text>
    </UIThemeProvider>,
  );

  rerender(
    <UIThemeProvider mode="light">
      <UIThemeProvider mode="dark">
        <Text>Demos</Text>
      </UIThemeProvider>
    </UIThemeProvider>,
  );

  expect(document.documentElement.classList.contains('dark')).toBe(true);

  rerender(
    <UIThemeProvider mode="light">
      <Text>Inicio</Text>
    </UIThemeProvider>,
  );

  expect(screen.getByText('Inicio')).toBeTruthy();
  expect(document.documentElement.classList.contains('light')).toBe(true);
  expect(document.documentElement.classList.contains('dark')).toBe(false);
});

test('does not render inline scripts that React would never execute', () => {
  const consoleError = jest
    .spyOn(console, 'error')
    .mockImplementation(() => undefined);

  render(
    <UIThemeProvider mode="dark">
      <Text>Contenido</Text>
    </UIThemeProvider>,
  );

  expect(document.querySelector('script')).toBeNull();
  expect(consoleError).not.toHaveBeenCalledWith(
    expect.stringContaining('Encountered a script tag'),
    expect.anything(),
  );

  consoleError.mockRestore();
});
