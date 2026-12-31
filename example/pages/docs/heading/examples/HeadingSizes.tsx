import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

const sizes = ['5xl', '4xl', '3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'];

export function HeadingSizes() {
  return (
    <VStack className="gap-1">
      {sizes.map((size) => (
        <Heading
          key={size}
          size={size}
        >
          Encabezado {size}
        </Heading>
      ))}
    </VStack>
  );
}
