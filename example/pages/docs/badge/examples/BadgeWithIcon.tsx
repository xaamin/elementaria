import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';
import { AlertCircleIcon, CheckCircleIcon } from '@/components/ui/icon';

export function BadgeWithIcon() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Badge
        variant="success"
        className="gap-1"
      >
        <Badge.Icon as={CheckCircleIcon} />
        <Badge.Text>Timbrada</Badge.Text>
      </Badge>
      <Badge
        variant="danger"
        className="gap-1"
      >
        <Badge.Icon as={AlertCircleIcon} />
        <Badge.Text>Rechazada</Badge.Text>
      </Badge>
    </HStack>
  );
}
