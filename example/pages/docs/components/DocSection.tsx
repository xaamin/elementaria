import type { ReactNode } from 'react';

import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

import { RichText } from './RichText';

export interface DocSectionProps {
  id: string;
  title: string;
  description?: string;
  level?: 2 | 3;
  children: ReactNode;
}

// Top-level sections separate their subsections more than nested ones.
const spacing = {
  2: { section: 'gap-8', content: 'gap-12 md:gap-16' },
  3: { section: 'gap-5', content: 'gap-5' },
};

export function DocSection({
  id,
  title,
  description,
  level = 2,
  children,
}: DocSectionProps) {
  const { section, content } = spacing[level];

  return (
    <VStack
      id={id}
      className={`scroll-mt-6 ${section}`}
    >
      <VStack className="gap-2">
        <Heading
          size={level === 2 ? '2xl' : 'lg'}
          role="heading"
          aria-level={level}
        >
          {title}
        </Heading>
        {!!description && (
          <RichText className="text-typography-600">{description}</RichText>
        )}
      </VStack>
      <VStack className={content}>{children}</VStack>
    </VStack>
  );
}
