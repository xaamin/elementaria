import { Platform } from 'react-native';

import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import { useClipboard } from '../hooks/useClipboard';

export interface CodeBlockProps {
  code: string;
  /** Accessible name of the code region and its copy action. */
  label: string;
  /** Text shown in the header, for example a file name. */
  title?: string;
  /** Drops the own frame to render as the last band of another card. */
  embedded?: boolean;
}

export function CodeBlock({
  code,
  label,
  title = 'TSX',
  embedded = false,
}: CodeBlockProps) {
  const { copyState, copy } = useClipboard();

  const frame = embedded
    ? 'border-t border-outline-200'
    : 'rounded-lg border border-outline-200';

  const canCopy = Platform.OS === 'web';

  return (
    <VStack className={`min-w-0 overflow-hidden bg-background-50 ${frame}`}>
      <HStack className="items-center justify-between gap-3 border-b border-outline-200 px-4 py-2">
        <Text
          size="xs"
          className="font-mono text-typography-500"
        >
          {title}
        </Text>
        {canCopy && (
          <Button
            size="xs"
            variant="ghost"
            className="h-8 px-2"
            accessibilityLabel={`Copiar ${label}`}
            onPress={() => copy(code)}
          >
            {copyState === 'copied' ? 'Copiado' : 'Copiar'}
          </Button>
        )}
      </HStack>
      <ScrollView
        horizontal
        accessibilityLabel={label}
        contentContainerStyle={{ padding: 16 }}
      >
        <Text
          size="sm"
          className="select-text font-mono leading-6 text-typography-900"
        >
          {code}
        </Text>
      </ScrollView>
      {copyState === 'error' && (
        <Text
          size="xs"
          role="status"
          className="px-4 pb-3 text-error-600"
        >
          No se pudo copiar. Selecciona el codigo y copialo manualmente.
        </Text>
      )}
    </VStack>
  );
}
