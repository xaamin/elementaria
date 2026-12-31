import { Input } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

export function InputStates() {
  return (
    <VStack className="w-full max-w-sm gap-4">
      <Input
        label="Deshabilitado"
        value="No disponible"
        isDisabled
      />
      <Input
        label="Solo lectura"
        value="RFC: XAXX010101000"
        isReadOnly
      />
      <Input
        label="Con error"
        value="correo@"
        error="El campo correo no es un correo valido."
        isFieldDirty
      />
    </VStack>
  );
}
