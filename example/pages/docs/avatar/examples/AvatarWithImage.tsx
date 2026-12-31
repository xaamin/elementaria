import { Avatar } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';

export function AvatarWithImage() {
  return (
    <HStack className="items-center justify-center gap-3">
      <Avatar
        size="lg"
        src="https://placehold.co/128x128/png"
        alt="Foto de Ana Lopez"
        text="Ana Lopez"
      />
      <Avatar
        size="lg"
        text="Luis Martinez"
      />
    </HStack>
  );
}
