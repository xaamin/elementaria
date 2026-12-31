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

export function AlertVariants() {
  return (
    <VStack className="w-full">
      {variants.map((variant) => (
        <Alert
          key={variant}
          variant={variant}
        >
          {`Mensaje con la variante ${variant}.`}
        </Alert>
      ))}
    </VStack>
  );
}
