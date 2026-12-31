import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import type { ControlValues, Playground as PlaygroundConfig } from '../types';
import { CodeBlock } from './CodeBlock';
import { PlaygroundControl } from './PlaygroundControl';

export interface PlaygroundProps {
  name: string;
  playground: PlaygroundConfig;
}

function initialValues({ controls }: PlaygroundConfig) {
  return Object.fromEntries(
    controls.map((control) => [control.name, control.default]),
  ) as ControlValues;
}

export function Playground({ name, playground }: PlaygroundProps) {
  const [values, setValues] = useState(() => initialValues(playground));

  const { controls, render, code } = playground;

  return (
    <VStack className="gap-4">
      <VStack className="overflow-hidden rounded-xl border border-outline-200 md:flex-row">
        <HStack className="min-h-64 flex-1 items-center justify-center p-8">
          {render(values)}
        </HStack>
        <VStack
          role="group"
          aria-label={`Controles de ${name}`}
          className="gap-4 border-t border-outline-200 p-4 md:w-72 md:border-l md:border-t-0"
        >
          <HStack className="items-center justify-between">
            <Text
              size="sm"
              bold
            >
              Props
            </Text>
            <Button
              size="xs"
              variant="ghost"
              className="h-8 px-2"
              onPress={() => setValues(initialValues(playground))}
            >
              Restablecer
            </Button>
          </HStack>
          {controls.map((control) => (
            <PlaygroundControl
              key={control.name}
              control={control}
              value={values[control.name]}
              onChange={(value) =>
                setValues((current) => ({ ...current, [control.name]: value }))
              }
            />
          ))}
        </VStack>
      </VStack>
      <CodeBlock
        label={`codigo de ${name}`}
        title="Example.tsx"
        code={code(values)}
      />
    </VStack>
  );
}
