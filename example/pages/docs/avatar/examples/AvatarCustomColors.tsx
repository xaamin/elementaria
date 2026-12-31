import { Avatar } from '@/components/ui/avatar';
import { HStack } from '@/components/ui/hstack';

export function AvatarCustomColors() {
  return (
    <HStack className="items-center justify-center gap-3">
      <Avatar
        size="lg"
        text="Ana Lopez"
        className="bg-primary-500"
        textClassName="text-typography-0"
      />
      <Avatar
        size="lg"
        text="Luis Martinez"
        className="bg-success-100"
        textClassName="text-success-700"
      />
      <Avatar
        size="lg"
        text="Equipo Ventas"
        className="bg-warning-100"
        textClassName="text-warning-700"
      />
    </HStack>
  );
}
