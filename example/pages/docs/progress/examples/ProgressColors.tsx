import { Progress } from '@/components/ui/progress';
import { VStack } from '@/components/ui/vstack';

export function ProgressColors() {
  return (
    <VStack className="w-72 gap-4">
      <Progress
        value={75}
        className="bg-background-100"
        filledTrackClassName="bg-success-500"
        aria-label="Sincronizacion"
      />
      <Progress
        value={8}
        aria-label="Respuestas por dia"
      >
        <Progress.FilledTrack className="bg-error-500" />
      </Progress>
    </VStack>
  );
}
