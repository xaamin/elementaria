import { Progress } from '@/components/ui/progress';
import { VStack } from '@/components/ui/vstack';

export function ProgressSizes() {
  return (
    <VStack className="w-72 gap-4">
      <Progress
        value={30}
        size="sm"
        aria-label="Progreso pequeno"
      />
      <Progress
        value={60}
        aria-label="Progreso mediano"
      />
      <Progress
        value={90}
        size="lg"
        aria-label="Progreso grande"
      />
    </VStack>
  );
}
