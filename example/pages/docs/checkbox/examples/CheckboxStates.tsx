import { Checkbox } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

export function CheckboxStates() {
  return (
    <VStack className="gap-4">
      <Checkbox
        isChecked
        isDisabled
      >
        Seleccionado y deshabilitado
      </Checkbox>
      <Checkbox
        isChecked={false}
        helpText="Recibiras un correo por cada factura emitida."
      >
        Enviar notificaciones
      </Checkbox>
      <Checkbox
        isChecked={false}
        error="Debes aceptar el aviso de privacidad."
        isFieldDirty
        isInvalid
      >
        Acepto el aviso de privacidad
      </Checkbox>
    </VStack>
  );
}
