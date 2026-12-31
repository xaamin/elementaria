import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const movements = Array.from({ length: 12 }, (_, index) => index + 1);

export function ScrollViewVertical() {
  return (
    <ScrollView className="h-48 w-64 rounded-lg border border-outline-200">
      <VStack className="gap-2 p-3">
        {movements.map((movement) => (
          <Text key={movement}>{`Movimiento ${movement}`}</Text>
        ))}
      </VStack>
    </ScrollView>
  );
}
