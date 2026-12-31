import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip, type TooltipProps } from '@/components/ui/tooltip';

const placements: TooltipProps['placement'][] = [
  'top',
  'right',
  'bottom',
  'left',
];

export function TooltipPlacements() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      {placements.map((placement) => (
        <Tooltip
          key={placement}
          placement={placement}
          openDelay={0}
          hasArrow
          trigger={(triggerProps) => (
            <Pressable
              {...triggerProps}
              accessibilityRole="button"
              className="rounded border border-outline-300 px-3 py-2"
            >
              <Text>{placement}</Text>
            </Pressable>
          )}
        >
          <Tooltip.Content>{`Tooltip en ${placement}`}</Tooltip.Content>
        </Tooltip>
      ))}
    </HStack>
  );
}
