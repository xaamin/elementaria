import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function TextStyles() {
  return (
    <VStack className="gap-2">
      <Text bold>Negrita</Text>
      <Text italic>Cursiva</Text>
      <Text underline>Subrayado</Text>
      <Text strikeThrough>Tachado</Text>
      <Text highlight>Resaltado</Text>
      <Text sub>Texto reducido con sub</Text>
    </VStack>
  );
}
