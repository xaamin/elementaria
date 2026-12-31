import { HStack } from '@/components/ui/hstack';
import {
  AlertCircleIcon,
  CheckCircleIcon,
  Icon,
  InfoIcon,
  SearchIcon,
} from '@/components/ui/icon';

export function IconColors() {
  return (
    <HStack className="items-center justify-center gap-4">
      <Icon
        as={SearchIcon}
        size="xl"
        className="text-typography-500"
      />
      <Icon
        as={InfoIcon}
        size="xl"
        className="text-info-600"
      />
      <Icon
        as={CheckCircleIcon}
        size="xl"
        className="text-success-600"
      />
      <Icon
        as={AlertCircleIcon}
        size="xl"
        className="text-error-600"
      />
    </HStack>
  );
}
