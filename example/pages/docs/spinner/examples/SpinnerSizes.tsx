import { HStack } from '@/components/ui/hstack';
import { Spinner } from '@/components/ui/spinner';

export function SpinnerSizes() {
  return (
    <HStack className="items-center justify-center gap-6">
      <Spinner size="small" />
      <Spinner size="large" />
    </HStack>
  );
}
