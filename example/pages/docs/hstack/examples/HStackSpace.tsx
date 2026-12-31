import { Center } from '@/components/ui/center';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const spaces = ['xs', 'md', 'xl'];

const items = ['1', '2', '3'];

export function HStackSpace() {
  return (
    <VStack className="gap-4">
      {spaces.map((space) => (
        <HStack
          key={space}
          space={space}
          className="items-center"
        >
          <Text
            size="sm"
            className="w-8"
          >
            {space}
          </Text>
          {items.map((item) => (
            <Center
              key={item}
              className="h-10 w-10 rounded-md bg-primary-100"
            >
              <Text>{item}</Text>
            </Center>
          ))}
        </HStack>
      ))}
    </VStack>
  );
}
