import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';

export function TooltipCustomContent() {
  return (
    <Tooltip
      placement="top"
      trigger={(triggerProps) => (
        <Pressable
          {...triggerProps}
          accessibilityRole="button"
          className="rounded border border-outline-300 px-3 py-2"
        >
          <Text>Guardar borrador</Text>
        </Pressable>
      )}
    >
      <Tooltip.Content className="max-w-64 gap-1 bg-background-900 px-3 py-2">
        <Tooltip.Text className="font-medium text-typography-0">
          Atajo: Ctrl + S
        </Tooltip.Text>
        <Tooltip.Text className="text-typography-0">
          El borrador se guarda sin enviarse al cliente.
        </Tooltip.Text>
      </Tooltip.Content>
    </Tooltip>
  );
}
