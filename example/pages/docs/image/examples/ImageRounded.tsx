import { HStack } from '@/components/ui/hstack';
import { Image } from '@/components/ui/image';

export function ImageRounded() {
  return (
    <HStack className="items-center justify-center gap-3">
      <Image
        src="https://placehold.co/256x256/png"
        alt="Imagen con esquinas redondeadas"
        size="lg"
        className="rounded-lg"
      />
      <Image
        src="https://placehold.co/256x256/png"
        alt="Imagen circular"
        size="lg"
        className="rounded-full"
      />
    </HStack>
  );
}
