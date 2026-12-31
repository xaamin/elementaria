import { Center } from '@/components/ui/center';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

const items = ['1', '2', '3'];

export function HStackReversed() {
  return (
    <HStack
      space="md"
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
    </HStack>
  );
}
