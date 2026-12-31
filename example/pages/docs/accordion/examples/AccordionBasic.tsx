import { Accordion } from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';

export function AccordionBasic() {
  return (
    <Accordion className="w-full">
      <Accordion.Item value="basic-shipping">
        <Accordion.Header>
          <Accordion.Trigger>
            <Accordion.Title>Envio</Accordion.Title>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Entrega en 2 a 4 dias habiles.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Divider />
      <Accordion.Item value="basic-returns">
        <Accordion.Header>
          <Accordion.Trigger>
            <Accordion.Title>Devoluciones</Accordion.Title>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Tienes 30 dias para devolver un producto.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
