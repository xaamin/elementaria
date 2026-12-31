import { Accordion } from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';

export function AccordionMultiple() {
  return (
    <Accordion
      type="multiple"
      defaultValue={['multiple-fiscal', 'multiple-contact']}
      className="w-full"
    >
      <Accordion.Item value="multiple-fiscal">
        <Accordion.Header>
          <Accordion.Trigger>Datos fiscales</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>RFC, razon social y regimen fiscal.</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Divider />
      <Accordion.Item value="multiple-contact">
        <Accordion.Header>
          <Accordion.Trigger>Contacto</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Correo y telefono del responsable.</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
