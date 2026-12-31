import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Portal } from '@/components/ui/portal';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';

test('an open portal renders its children', async () => {
  await render(
    <View>
      <Portal isOpen>
        <Text>Contenido flotante</Text>
      </Portal>
    </View>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Contenido flotante')).toBeOnTheScreen();
});

test('a closed portal renders nothing', async () => {
  await render(
    <Portal isOpen={false}>
      <Text>Contenido flotante</Text>
    </Portal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Contenido flotante')).not.toBeOnTheScreen();
});

test('a portal follows isOpen across rerenders', async () => {
  await render(
    <Portal isOpen={false}>
      <Text>Contenido flotante</Text>
    </Portal>,
    { wrapper: OverlayProvider },
  );

  await screen.rerender(
    <Portal isOpen>
      <Text>Contenido flotante</Text>
    </Portal>,
  );

  expect(screen.getByText('Contenido flotante')).toBeOnTheScreen();

  await screen.rerender(
    <Portal isOpen={false}>
      <Text>Contenido flotante</Text>
    </Portal>,
  );

  expect(screen.queryByText('Contenido flotante')).not.toBeOnTheScreen();
});

test('a portal mounted open hides when isOpen turns false', async () => {
  await render(
    <Portal isOpen>
      <Text>Contenido flotante</Text>
    </Portal>,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Contenido flotante')).toBeOnTheScreen();

  await screen.rerender(
    <Portal isOpen={false}>
      <Text>Contenido flotante</Text>
    </Portal>,
  );

  expect(screen.queryByText('Contenido flotante')).not.toBeOnTheScreen();
});
