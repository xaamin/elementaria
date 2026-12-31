import { Button } from '@/components/ui/button';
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

export function ButtonVariants() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      {variants.map((variant) => (
        <Button
          key={variant}
          variant={variant}
          size="sm"
        >
          {variant}
        </Button>
      ))}
    </HStack>
  );
}
