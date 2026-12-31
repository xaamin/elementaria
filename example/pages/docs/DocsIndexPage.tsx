import { useRouter } from 'expo-router';

import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { RichText } from './components/RichText';
import { catalog, findDoc } from './registry';

export function DocsIndexPage() {
  const { push } = useRouter();

  return (
    <VStack className="gap-10 pb-12">
      <VStack className="gap-3">
        <Heading size="3xl">Componentes</Heading>
        <Text className="text-typography-600">
          Referencia interactiva de components/ui: prueba las props, copia el
          codigo y consulta sus tipos por plataforma.
        </Text>
      </VStack>
      {catalog.map((group) => (
        <VStack
          key={group.title}
          className="gap-4"
        >
          <Heading size="lg">{group.title}</Heading>
          <HStack className="flex-wrap gap-4">
            {group.items.map(({ name, slug }) => {
              const doc = findDoc(slug);

              if (!doc) {
                return (
                  <VStack
                    key={slug}
                    className="w-full gap-1 rounded-xl border border-dashed border-outline-200 p-4 opacity-60 md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
                  >
                    <Text bold>{name}</Text>
                    <Text size="sm">Proximamente</Text>
                  </VStack>
                );
              }

              return (
                <Pressable
                  key={slug}
                  role="link"
                  className="w-full gap-1 rounded-xl border border-outline-200 p-4 hover:border-primary-400 hover:bg-background-50 md:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]"
                  onPress={() => push(`/docs/${slug}`)}
                >
                  <Text bold>{name}</Text>
                  <RichText
                    size="sm"
                    className="text-typography-600"
                  >
                    {doc.description}
                  </RichText>
                </Pressable>
              );
            })}
          </HStack>
        </VStack>
      ))}
    </VStack>
  );
}
