import { Switch } from '@/components/ui/switch';
import { VStack } from '@/components/ui/vstack';

export function SwitchDisabled() {
  return (
    <VStack className="gap-3">
      <Switch
        label="Activo y bloqueado"
        containerClassName="w-auto"
        value
        disabled
      />
      <Switch
        label="Inactivo y bloqueado"
        containerClassName="w-auto"
        value={false}
        disabled
      />
    </VStack>
  );
}
