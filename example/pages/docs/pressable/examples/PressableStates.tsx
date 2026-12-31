import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

export function PressableStates() {
  return (
    <Pressable
      accessibilityRole="button"
      className="rounded-lg border border-outline-200 px-4 py-3 data-[active=true]:bg-background-100 data-[hover=true]:bg-background-50"
    >
      <Text>Pasa el cursor o mantenme pulsado</Text>
    </Pressable>
  );
}
