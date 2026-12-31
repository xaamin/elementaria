import { useRouter } from 'expo-router';

import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

import { docs } from '../registry';

export function DocPager({ slug }: { slug: string }) {
  const { push } = useRouter();

  const index = docs.findIndex((doc) => doc.slug === slug);

  const previous = index > 0 ? docs[index - 1] : undefined;

  const next = docs[index + 1];

  if (!previous && !next) {
    return null;
  }

  return (
    <HStack className="justify-between gap-4 border-t border-outline-200 pt-6">
      {previous && (
        <Pressable
          role="link"
          className="rounded-lg border border-outline-200 p-4 hover:bg-background-50"
          onPress={() => push(`/docs/${previous.slug}`)}
        >
          <Text size="xs">Anterior</Text>
          <Text bold>{previous.name}</Text>
        </Pressable>
      )}
      {next && (
        <Pressable
          role="link"
          className="ml-auto items-end rounded-lg border border-outline-200 p-4 hover:bg-background-50"
          onPress={() => push(`/docs/${next.slug}`)}
        >
          <Text size="xs">Siguiente</Text>
          <Text bold>{next.name}</Text>
        </Pressable>
      )}
    </HStack>
  );
}
