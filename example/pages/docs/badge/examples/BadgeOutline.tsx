import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';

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

export function BadgeOutline() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      {variants.map((variant) => (
        <Badge
          key={variant}
          variant={variant}
          outline
        >
          {variant}
        </Badge>
      ))}
    </HStack>
  );
}
