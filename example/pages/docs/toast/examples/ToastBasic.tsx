import { Button } from '@/components/ui/button';
import { Toast, useToast } from '@/components/ui/toast';

export function ToastBasic() {
  const { show } = useToast();

  const notify = () => {
    show({
      placement: 'top',
      render: ({ id }) => (
        <Toast nativeID={`toast-${id}`}>
          <Toast.Title>Borrador guardado</Toast.Title>
          <Toast.Description>Puedes continuar mas tarde.</Toast.Description>
        </Toast>
      ),
    });
  };

  return (
    <Button
      size="sm"
      className="self-center"
      onPress={notify}
    >
      Mostrar toast
    </Button>
  );
}
