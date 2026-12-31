import { Alert } from '@/components/ui/alert';
import { VStack } from '@/components/ui/vstack';

const variants = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'dark',
  'light',
  'neutral',
] as const;

export function AlertOutline() {
  return (
    <VStack className="w-full">
      {variants.map((variant) => (
        <Alert
          key={variant}
          variant={variant}
          outline
        >
          {`Alerta ${variant} con borde y fondo neutro.`}
        </Alert>
      ))}
    </VStack>
  );
}
