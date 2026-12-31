import { Center } from '@/components/ui/center';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const spaces = ['xs', 'md', 'xl'];

const items = ['1', '2', '3'];

export function VStackSpace() {
  return (
    <HStack className="gap-8">
      {spaces.map((space) => (
        <VStack
          key={space}
          space={space}
          className="items-center"
        >
          <Text size="sm">{space}</Text>
          {items.map((item) => (
            <Center
              key={item}
              className="h-10 w-10 rounded-md bg-primary-100"
            >
              <Text>{item}</Text>
            </Center>
          ))}
        </VStack>
      ))}
    </HStack>
  );
}
