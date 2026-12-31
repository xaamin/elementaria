import { Center } from '@/components/ui/center';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const items = ['1', '2', '3'];

export function VStackReversed() {
  return (
    <VStack
      space="sm"
      reversed
    >
      {items.map((item) => (
        <Center
          key={item}
          className="h-10 w-10 rounded-md bg-primary-100"
        >
          <Text>{item}</Text>
        </Center>
      ))}
    </VStack>
  );
}
