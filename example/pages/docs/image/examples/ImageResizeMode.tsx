import { HStack } from '@/components/ui/hstack';
import { Image } from '@/components/ui/image';

const modes = ['cover', 'contain', 'stretch', 'center'] as const;

export function ImageResizeMode() {
  return (
    <HStack className="flex-wrap justify-center gap-3">
      {modes.map((mode) => (
        <Image
          key={mode}
          src="https://placehold.co/320x160/png"
          alt={`Ajuste ${mode}`}
          size="xl"
          resizeMode={mode}
          className="bg-background-100"
        />
      ))}
    </HStack>
  );
}
