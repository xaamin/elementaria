import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

export function HeadingStyles() {
  return (
    <VStack className="gap-2">
      <Heading size="md">Normal</Heading>
      <Heading
        size="md"
        italic
      >
        Cursiva
      </Heading>
      <Heading
        size="md"
        underline
      >
        Subrayado
      </Heading>
      <Heading
        size="md"
        strikeThrough
      >
        Tachado
      </Heading>
      <Heading
        size="md"
        highlight
      >
        Resaltado
      </Heading>
    </VStack>
  );
}
