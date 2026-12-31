import { HStack } from '@/components/ui/hstack';
import { Progress } from '@/components/ui/progress';

const levels = [20, 45, 70, 95];

export function ProgressVertical() {
  return (
    <HStack className="h-24 gap-3">
      {levels.map((level) => (
        <Progress
          key={level}
          value={level}
          orientation="vertical"
          aria-label={`Nivel ${level}`}
        />
      ))}
    </HStack>
  );
}
