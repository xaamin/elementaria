import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Toast, type ToastShowOptions, useToast } from '@/components/ui/toast';

const placements: ToastShowOptions['placement'][] = [
  'top left',
  'top',
  'top right',
  'bottom left',
  'bottom',
  'bottom right',
];

export function ToastPlacements() {
  const { show } = useToast();

  const notify = (placement: ToastShowOptions['placement']) => {
    show({
      placement,
      duration: 3000,
      render: ({ id }) => (
        <Toast
          nativeID={`toast-${id}`}
          variant="info"
        >
          <Toast.Title>{`Posicion ${placement}`}</Toast.Title>
        </Toast>
      ),
    });
  };

  return (
    <HStack className="flex-wrap justify-center gap-2">
      {placements.map((placement) => (
        <Button
          key={placement}
          size="sm"
          variant="light"
          onPress={() => notify(placement)}
        >
          {placement}
        </Button>
      ))}
    </HStack>
  );
}
