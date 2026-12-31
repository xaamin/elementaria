import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Toast, type ToastProps, useToast } from '@/components/ui/toast';

const variants: ToastProps['variant'][] = [
  'success',
  'danger',
  'warning',
  'info',
];

export function ToastOutline() {
  const { show } = useToast();

  const notify = (variant: ToastProps['variant']) => {
    show({
      placement: 'top',
      duration: 3000,
      render: ({ id }) => (
        <Toast
          nativeID={`toast-${id}`}
          variant={variant}
          outline
        >
          <Toast.Title>{`Toast ${variant}`}</Toast.Title>
          <Toast.Description>Presentacion con borde.</Toast.Description>
        </Toast>
      ),
    });
  };

  return (
    <HStack className="flex-wrap justify-center gap-2">
      {variants.map((variant) => (
        <Button
          key={variant}
          size="sm"
          variant={variant}
          outline
          onPress={() => notify(variant)}
        >
          {variant}
        </Button>
      ))}
    </HStack>
  );
}
