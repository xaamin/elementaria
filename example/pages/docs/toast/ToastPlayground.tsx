import { Button } from '@/components/ui/button';
import {
  Toast,
  type ToastProps,
  type ToastShowOptions,
  useToast,
} from '@/components/ui/toast';

export interface ToastPlaygroundProps {
  variant?: ToastProps['variant'];
  outline: boolean;
  placement: ToastShowOptions['placement'];
  duration: number | null;
  title: string;
  description: string;
}

/** Opens a toast with the playground values; `useToast` needs a component. */
export function ToastPlayground({
  variant,
  outline,
  placement,
  duration,
  title,
  description,
}: ToastPlaygroundProps) {
  const { show } = useToast();

  const notify = () => {
    show({
      placement,
      duration,
      render: ({ id }) => (
        <Toast
          nativeID={`toast-${id}`}
          variant={variant}
          outline={outline}
        >
          {!!title && <Toast.Title>{title}</Toast.Title>}
          {!!description && (
            <Toast.Description>{description}</Toast.Description>
          )}
        </Toast>
      ),
    });
  };

  return (
    <Button
      className="self-center"
      onPress={notify}
    >
      Mostrar toast
    </Button>
  );
}
