import { HStack } from '@/components/ui/hstack';
import { CheckCircleIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

export function IconWithText() {
  return (
    <HStack className="items-center gap-2">
      <Icon
        as={CheckCircleIcon}
        size="sm"
        className="text-success-600"
      />
      <Text
        size="sm"
        className="text-success-600"
      >
        Factura timbrada
      </Text>
    </HStack>
  );
}
