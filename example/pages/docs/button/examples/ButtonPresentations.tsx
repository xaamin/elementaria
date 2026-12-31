import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';

const variants = ['outline', 'ghost', 'link'] as const;

export function ButtonPresentations() {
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
