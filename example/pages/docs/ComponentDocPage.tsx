import { useLocalSearchParams, useRouter } from 'expo-router';
import { Platform } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { apiType, exampleSourceOf } from './api';
import { CodeBlock } from './components/CodeBlock';
import { DocPager } from './components/DocPager';
import { DocSection } from './components/DocSection';
import { ExamplePreview } from './components/ExamplePreview';
import { PlatformTable } from './components/PlatformTable';
import { Playground } from './components/Playground';
import { PropsTable } from './components/PropsTable';
import { RichText } from './components/RichText';
import { TableOfContents } from './components/TableOfContents';
import { findDoc } from './registry';
import type { ComponentDoc } from './types';

function memberId(name: string) {
  return `props-${name.toLowerCase().replace(/\W+/g, '-')}`;
}

function tableOfContents(doc: ComponentDoc) {
  return [
    ...(doc.playground ? [{ id: 'playground', title: 'Playground' }] : []),
    { id: 'api', title: 'Referencia de la API' },
    ...doc.members.map(({ name }) => ({
      id: memberId(name),
      title: name,
      nested: true,
    })),
    { id: 'tipo', title: 'Tipo de componente' },
    ...doc.notes.map(({ title }) => ({
      id: `nota-${title.toLowerCase()}`,
      title,
    })),
    { id: 'ejemplos', title: 'Ejemplos' },
  ];
}

export function ComponentDocPage() {
  const { component } = useLocalSearchParams<{ component: string }>();

  const { push } = useRouter();

  const doc = findDoc(component);

  if (!doc) {
    return (
      <VStack className="items-start gap-4 p-8">
        <Heading size="xl">Componente sin documentar</Heading>
        <Text>
          Todavia no hay documentacion para {component}. Consulta la guia de
          components/ui.
        </Text>
        <Button
          variant="light"
          onPress={() => push('/docs')}
        >
          Ver componentes documentados
        </Button>
      </VStack>
    );
  }

  const canPreview = doc.webOnly !== true || Platform.OS === 'web';

  const declarations = doc.members
    .map(({ propsType }) => apiType('native', doc.folder, propsType))
    // Declarations of the repository; re-exported package types are skipped.
    .filter(
      (type) =>
        !type?.source?.includes('node_modules/') &&
        /^export (interface|type) /.test(type?.declaration ?? ''),
    )
    .map((type) => type?.declaration)
    .join('\n\n');

  return (
    <HStack className="w-full gap-10">
      <VStack className="min-w-0 flex-1 gap-16 pb-16 md:gap-24">
        <VStack className="gap-3">
          <HStack className="items-center gap-2">
            <Badge
              size="sm"
              variant="light"
            >
              {`components/ui/${doc.folder}`}
            </Badge>
          </HStack>
          <Heading
            size="3xl"
            role="heading"
            aria-level={1}
          >
            {doc.name}
          </Heading>
          <RichText
            size="lg"
            className="text-typography-600"
          >
            {doc.description}
          </RichText>
        </VStack>

        {doc.playground && canPreview && (
          <DocSection
            id="playground"
            title="Playground"
            description="Cambia las props y copia el codigo resultante."
          >
            <Playground
              name={doc.name}
              playground={doc.playground}
            />
          </DocSection>
        )}

        <DocSection
          id="api"
          title="Referencia de la API"
          description="Importa el componente desde su carpeta; los tipos se exportan desde la misma ruta."
        >
          <CodeBlock
            label={`importacion de ${doc.name}`}
            code={doc.importStatement}
          />
          <CodeBlock
            label={`anatomia de ${doc.name}`}
            title="Anatomia"
            code={doc.anatomy}
          />
          {doc.members.map((member) => (
            <DocSection
              key={member.name}
              id={memberId(member.name)}
              title={member.name}
              description={member.description}
              level={3}
            >
              <PropsTable
                name={member.name}
                native={apiType('native', doc.folder, member.propsType)}
                web={apiType('web', doc.folder, member.propsType)}
                descriptions={member.props}
                defaults={member.defaults}
              />
              <Text size="xs">
                Tipo: {member.propsType} de @/components/ui/{doc.folder}
              </Text>
            </DocSection>
          ))}
        </DocSection>

        <DocSection
          id="tipo"
          title="Tipo de componente"
          description="Elemento que se renderiza en cada plataforma y contrato TypeScript publico."
        >
          <PlatformTable
            name={doc.name}
            platforms={doc.platforms}
          />
          {!!declarations && (
            <CodeBlock
              label={`tipos de ${doc.name}`}
              title="Definicion de tipos"
              code={declarations}
            />
          )}
        </DocSection>

        {doc.notes.map(({ title, items }) => (
          <DocSection
            key={title}
            id={`nota-${title.toLowerCase()}`}
            title={title}
          >
            <VStack className="gap-2">
              {items.map((note) => (
                <HStack
                  key={note}
                  className="gap-2"
                >
                  <Text>•</Text>
                  <RichText className="flex-1">{note}</RichText>
                </HStack>
              ))}
            </VStack>
          </DocSection>
        ))}

        <DocSection
          id="ejemplos"
          title="Ejemplos"
        >
          {doc.examples.map((example) => (
            <ExamplePreview
              key={example.id}
              example={example}
              source={exampleSourceOf(doc.slug, example.id)}
              previewable={canPreview}
            />
          ))}
          <Text size="sm">Guia completa: {doc.guide}</Text>
        </DocSection>

        <DocPager slug={doc.slug} />
      </VStack>

      {Platform.OS === 'web' && (
        <VStack className="hidden w-52 xl:flex">
          <VStack className="sticky top-6">
            <TableOfContents entries={tableOfContents(doc)} />
          </VStack>
        </VStack>
      )}
    </HStack>
  );
}
