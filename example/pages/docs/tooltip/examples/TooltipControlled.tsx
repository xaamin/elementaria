import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Tooltip } from '@/components/ui/tooltip';
import { VStack } from '@/components/ui/vstack';

export function TooltipControlled() {
  const [open, setOpen] = useState(false);

  return (
    <VStack className="items-center gap-4">
      <Tooltip
        isOpen={open}
        placement="bottom"
        trigger={(triggerProps) => (
          <Pressable
            {...triggerProps}
            accessibilityRole="button"
            className="rounded border border-outline-300 px-3 py-2"
          >
            <Text>Campo con ayuda</Text>
          </Pressable>
        )}
      >
        <Tooltip.Content>Abierto desde el estado del padre.</Tooltip.Content>
      </Tooltip>
      <Button
        size="sm"
        variant="light"
        className="self-center"
        onPress={() => setOpen((value) => !value)}
      >
        {open ? 'Ocultar ayuda' : 'Mostrar ayuda'}
      </Button>
    </VStack>
  );
}
