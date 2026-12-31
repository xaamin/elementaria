import { Center } from '@/components/ui/center';
import { Heading } from '@/components/ui/heading';
import { Icon, SearchIcon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

export function CenterEmpty() {
  return (
    <Center className="w-full max-w-sm gap-2 rounded-xl border border-dashed border-outline-300 p-8">
      <Icon
        as={SearchIcon}
        size="xl"
        className="text-typography-400"
      />
      <Heading size="sm">Sin resultados</Heading>
      <Text
        size="sm"
        className="text-center"
      >
        Ajusta los filtros para encontrar lo que buscas.
      </Text>
    </Center>
  );
}
