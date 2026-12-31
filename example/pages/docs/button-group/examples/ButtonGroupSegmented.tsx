import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const views = [
  { value: 'day', label: 'Dia' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
];

export function ButtonGroupSegmented() {
  const [view, setView] = useState('week');

  return (
    <VStack className="items-center gap-3">
      <ButtonGroup>
        {views.map(({ value, label }) => (
          <Button
            key={value}
            variant={view === value ? 'primary' : 'light'}
            size="sm"
            onPress={() => setView(value)}
          >
            {label}
          </Button>
        ))}
      </ButtonGroup>
      <Text size="sm">Vista seleccionada: {view}</Text>
    </VStack>
  );
}
