import { Avatar } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function AvatarWithName() {
  return (
    <HStack className="items-center gap-3">
      <Avatar
        size="md"
        text="Ana Lopez"
      />
      <VStack>
        <Text bold>Ana Lopez</Text>
        <Text
          size="sm"
          className="text-typography-500"
        >
          ana.lopez@ejemplo.com
        </Text>
      </VStack>
    </HStack>
  );
}
