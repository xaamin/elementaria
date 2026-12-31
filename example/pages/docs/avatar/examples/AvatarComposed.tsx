import { Avatar } from '@/components/ui/avatar';

export function AvatarComposed() {
  return (
    <Avatar size="xl">
      <Avatar.Text className="text-3xl">Ana Lopez</Avatar.Text>
      <Avatar.Image
        source={{ uri: 'https://placehold.co/192x192/png' }}
        alt="Foto de Ana Lopez"
      />
      <Avatar.Badge className="h-6 w-6 bg-info-500" />
    </Avatar>
  );
}
