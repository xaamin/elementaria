import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];

export function TextSizes() {
  return (
    <VStack className="gap-1">
      {sizes.map((size) => (
        <Text
          key={size}
          size={size}
        >
          Texto {size}
        </Text>
      ))}
    </VStack>
  );
}
