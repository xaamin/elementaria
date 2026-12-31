import { Avatar } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';

export function AvatarWithBadge() {
  return (
    <HStack className="items-center justify-center gap-3">
      <Avatar
        size="lg"
        text="Ana Lopez"
        badge="success"
      />
      <Avatar
        size="lg"
        text="Luis Martinez"
        badge="warning"
      />
      <Avatar
        size="lg"
        text="Equipo Ventas"
        badge="error"
      />
    </HStack>
  );
}
