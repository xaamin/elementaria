import { Avatar } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

export function AvatarSizes() {
  return (
    <HStack className="flex-wrap items-center justify-center gap-3">
      {sizes.map((size) => (
        <Avatar
          key={size}
          size={size}
          text="Ana Lopez"
        />
      ))}
    </HStack>
  );
}
