import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

export function PressableDisabled() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Pressable
        accessibilityRole="button"
        className="rounded-lg border border-outline-200 px-4 py-3"
      >
        <Text>Disponible</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled
        className="rounded-lg border border-outline-200 px-4 py-3"
      >
        <Text>No disponible</Text>
      </Pressable>
    </HStack>
  );
}
