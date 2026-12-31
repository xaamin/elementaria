import { HStack } from '@/components/ui/hstack';
import { Icon, InfoIcon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';

export function TooltipIconTrigger() {
  return (
    <HStack className="items-center gap-2">
      <Text>Regimen fiscal</Text>
      <Tooltip
        placement="right"
        trigger={(triggerProps) => (
          <Pressable
            {...triggerProps}
            accessibilityRole="button"
            accessibilityLabel="Ayuda sobre el regimen fiscal"
            className="rounded-full p-1"
          >
            <Icon
              as={InfoIcon}
              size="sm"
            />
          </Pressable>
        )}
      >
        <Tooltip.Content>Consultalo en tu constancia fiscal.</Tooltip.Content>
      </Tooltip>
    </HStack>
  );
}
