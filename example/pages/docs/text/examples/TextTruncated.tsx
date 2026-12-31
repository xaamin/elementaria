import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TextTruncated() {
  return (
    <VStack className="w-64">
      <Text isTruncated>
        Comercializadora de productos agricolas del norte, sociedad anonima de
        capital variable
      </Text>
    </VStack>
  );
}
