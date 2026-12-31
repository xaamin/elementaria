import { HStack } from '@/components/ui/hstack';
import { Spinner } from '@/components/ui/spinner';

const colors = ['#2563eb', '#16a34a', '#dc2626', '#ea580c'];

export function SpinnerColors() {
  return (
    <HStack className="items-center justify-center gap-6">
      {colors.map((color) => (
        <Spinner
          key={color}
          size="large"
          color={color}
        />
      ))}
    </HStack>
  );
}
