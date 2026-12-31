import { Button } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Toast, useToast } from '@/components/ui/toast';
import { VStack } from '@/components/ui/vstack';

export function ToastPersistent() {
  const { show, close, closeAll } = useToast();

  const notify = () => {
    show({
      placement: 'bottom right',
      duration: null,
      render: ({ id }) => (
        <Toast
          nativeID={`toast-${id}`}
          variant="warning"
          outline
        >
          <VStack className="gap-2">
            <Toast.Title>Sincronizacion pendiente</Toast.Title>
            <Toast.Description>
              Hay 3 facturas sin enviar al SAT.
            </Toast.Description>
            <Button
              size="xs"
              variant="warning"
              onPress={() => close(id)}
            >
              Cerrar
            </Button>
          </VStack>
        </Toast>
      ),
    });
  };

  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Button
        size="sm"
        onPress={notify}
      >
        Mostrar persistente
      </Button>
      <Button
        size="sm"
        variant="light"
        onPress={closeAll}
      >
        Cerrar todos
      </Button>
    </HStack>
  );
}
