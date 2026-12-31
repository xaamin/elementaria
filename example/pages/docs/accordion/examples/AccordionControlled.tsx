import { useState } from 'react';

import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const sections = [
  {
    value: 'controlled-orders',
    title: 'Pedidos',
    body: '12 pedidos abiertos.',
  },
  { value: 'controlled-invoices', title: 'Facturas', body: '3 por timbrar.' },
];

export function AccordionControlled() {
  const [open, setOpen] = useState<string[]>([]);

  return (
    <VStack className="w-full gap-3">
      <HStack className="gap-2">
        <Button
          size="sm"
          variant="light"
          onPress={() => setOpen(sections.map(({ value }) => value))}
        >
          Expandir todo
        </Button>
        <Button
          size="sm"
          variant="light"
          onPress={() => setOpen([])}
        >
          Contraer todo
        </Button>
      </HStack>
      <Accordion
        type="multiple"
        value={open}
        onValueChange={setOpen}
        className="w-full"
      >
        {sections.map(({ value, title, body }) => (
          <Accordion.Item
            key={value}
            value={value}
          >
            <Accordion.Header>
              <Accordion.Trigger>{title}</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>
              <Text>{body}</Text>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    </VStack>
  );
}
