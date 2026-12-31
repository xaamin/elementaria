import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';

export function BadgeCount() {
  const pending = 12;

  return (
    <HStack className="items-center justify-center gap-2">
      <Text>Facturas por revisar</Text>
      <Badge
        variant="warning"
        pill
      >
        <Badge.Text>{pending}</Badge.Text>
      </Badge>
    </HStack>
  );
}
