import { Accordion } from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';

export function AccordionUnfilled() {
  return (
    <Accordion
      variant="unfilled"
      size="sm"
      className="w-full"
    >
      <Accordion.Item value="unfilled-plan">
        <Accordion.Header>
          <Accordion.Trigger>Plan contratado</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Plan profesional con 5 usuarios.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Divider />
      <Accordion.Item value="unfilled-renewal">
        <Accordion.Header>
          <Accordion.Trigger>Renovacion</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text size="sm">Se renueva el 1 de enero.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
