import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Box } from '@/components/ui/box';
import { Center } from '@/components/ui/center';
import { FlatList } from '@/components/ui/flat-list';
import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { VStack } from '@/components/ui/vstack';

test('pressables emit presses and respect disabled', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Pressable
      role="button"
      aria-label="Abrir"
      onPress={onPress}
    >
      <Text>Abrir</Text>
    </Pressable>,
  );

  await user.press(screen.getByRole('button', { name: 'Abrir' }));

  expect(onPress).toHaveBeenCalledTimes(1);

  await screen.rerender(
    <Pressable
      role="button"
      aria-label="Abrir"
      disabled
      onPress={onPress}
    >
      <Text>Abrir</Text>
    </Pressable>,
  );

  expect(screen.getByRole('button', { name: 'Abrir' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Abrir' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('layout primitives render their children', async () => {
  await render(
    <SafeAreaView>
      <ScrollView>
        <View>
          <Box>
            <Center>
              <Text>Centro</Text>
            </Center>
          </Box>
          <HStack space="sm">
            <Text>Izquierda</Text>
            <Text>Derecha</Text>
          </HStack>
          <VStack
            space="md"
            reversed
          >
            <Text>Arriba</Text>
          </VStack>
        </View>
      </ScrollView>
    </SafeAreaView>,
  );

  for (const text of ['Centro', 'Izquierda', 'Derecha', 'Arriba']) {
    expect(screen.getByText(text)).toBeOnTheScreen();
  }
});

test('flat lists render every item', async () => {
  await render(
    <FlatList
      data={[
        { id: '1', name: 'Ana' },
        { id: '2', name: 'Luis' },
      ]}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />,
  );

  expect(screen.getByText('Ana')).toBeOnTheScreen();
  expect(screen.getByText('Luis')).toBeOnTheScreen();
});
