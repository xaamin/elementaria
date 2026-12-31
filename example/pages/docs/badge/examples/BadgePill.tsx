import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';

const variants = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
  'neutral',
] as const;

export function BadgePill() {
  return (
    <VStack className="gap-3">
      <HStack className="flex-wrap justify-center gap-2">
        {variants.map((variant) => (
          <Badge
            key={variant}
            variant={variant}
            pill
          >
            {variant}
          </Badge>
        ))}
      </HStack>
      <HStack className="flex-wrap justify-center gap-2">
        {variants.map((variant) => (
          <Badge
            key={variant}
            variant={variant}
            outline
            pill
          >
            {variant}
          </Badge>
        ))}
      </HStack>
    </VStack>
  );
}
