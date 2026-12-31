import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export function ButtonSizes() {
  return (
    <HStack className="flex-wrap items-center justify-center gap-2">
      {sizes.map((size) => (
        <Button
          key={size}
          size={size}
        >
          {size}
        </Button>
      ))}
    </HStack>
  );
}
