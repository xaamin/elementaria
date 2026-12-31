import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import type { DocExample } from '../types';
import { CodeBlock } from './CodeBlock';
import { DocSection } from './DocSection';

export interface ExamplePreviewProps {
  example: DocExample;
  source: string;
  /** `false` replaces the preview with a notice (web-only components). */
  previewable?: boolean;
}

export function ExamplePreview({
  example,
  source,
  previewable = true,
}: ExamplePreviewProps) {
  const [showCode, setShowCode] = useState(false);

  const { Component, id, title, description } = example;

  return (
    <DocSection
      id={`ejemplo-${id}`}
      title={title}
      description={description}
      level={3}
    >
      <VStack className="overflow-hidden rounded-xl border border-outline-200">
        <VStack className="min-h-32 items-center justify-center p-6">
          {previewable && <Component />}
          {!previewable && (
            <Text
              size="sm"
              className="text-center"
            >
              Vista previa disponible solo en web.
            </Text>
          )}
        </VStack>
        <HStack className="justify-end border-t border-outline-200 px-3 py-2">
          <Button
            size="xs"
            variant="ghost"
            className="h-8 px-2"
            accessibilityLabel={`${showCode ? 'Ocultar' : 'Ver'} codigo de ${title}`}
            onPress={() => setShowCode((value) => !value)}
          >
            {showCode ? 'Ocultar codigo' : 'Ver codigo'}
          </Button>
        </HStack>
        {showCode && (
          <CodeBlock
            label={`codigo de ${title}`}
            title={`${id}.tsx`}
            code={source}
            embedded
          />
        )}
      </VStack>
    </DocSection>
  );
}
