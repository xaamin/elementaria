import { Progress } from '@/components/ui/progress';
import { VStack } from '@/components/ui/vstack';

export function ProgressWithLabel() {
  return (
    <VStack className="w-72">
      <Progress value={94}>Crédito del periodo</Progress>
    </VStack>
  );
}
