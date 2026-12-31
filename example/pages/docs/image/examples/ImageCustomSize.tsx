import { Image } from '@/components/ui/image';

export function ImageCustomSize() {
  return (
    <Image
      src="https://placehold.co/640x360/png"
      alt="Portada del reporte"
      size="none"
      className="aspect-video w-full max-w-md self-center"
    />
  );
}
