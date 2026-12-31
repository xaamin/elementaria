import { HStack } from '@/components/ui/hstack';
import { Icon, StarIcon } from '@/components/ui/icon';

const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'];

export function IconSizes() {
  return (
    <HStack className="items-center justify-center gap-4">
      {sizes.map((size) => (
        <Icon
          key={size}
          as={StarIcon}
          size={size}
        />
      ))}
      <Icon
        as={StarIcon}
        size={32}
      />
    </HStack>
  );
}
