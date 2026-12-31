import { HStack } from '@/components/ui/hstack';
import { Image } from '@/components/ui/image';

const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];

export function ImageSizes() {
  return (
    <HStack className="flex-wrap items-end justify-center gap-3">
      {sizes.map((size) => (
        <Image
          key={size}
          src="https://placehold.co/256x256/png"
          alt={`Imagen de ejemplo ${size}`}
          size={size}
        />
      ))}
    </HStack>
  );
}
