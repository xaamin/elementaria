import type { ReactNode } from 'react';

import { Text } from '@/components/ui/text';

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <Text
      size="sm"
      className="rounded bg-background-100 px-1.5 py-0.5 font-mono text-typography-900"
    >
      {children}
    </Text>
  );
}
