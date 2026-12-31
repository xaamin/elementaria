import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';

export function TooltipBasic() {
  return (
    <Tooltip
      trigger={(triggerProps) => (
        <Pressable
          {...triggerProps}
          accessibilityRole="button"
          className="rounded border border-outline-300 px-3 py-2"
        >
          <Text>Pasa el cursor o enfoca</Text>
        </Pressable>
      )}
    >
      <Tooltip.Content>Ayuda breve sobre la accion.</Tooltip.Content>
    </Tooltip>
  );
}
