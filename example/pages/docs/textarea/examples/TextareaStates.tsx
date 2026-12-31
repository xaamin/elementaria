import { Textarea } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

export function TextareaStates() {
  return (
    <VStack className="w-full max-w-sm gap-4">
      <Textarea
        label="Deshabilitado"
        value="Este comentario no se puede editar."
        disabled
      />
      <Textarea
        label="Solo lectura"
        value="Pedido entregado en sucursal."
        readonly
      />
      <Textarea
        label="Con error"
        value="Corto"
        error="El campo motivo debe contener al menos 10 caracteres."
        isFieldDirty
      />
    </VStack>
  );
}
