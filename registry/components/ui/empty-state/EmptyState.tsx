import { cn } from '@/components/cn';

import { Button, type ButtonVariant } from '../button';
import { Image } from '../image';
import { Text } from '../text';
import { TEXT_TITLE } from '../typography';
import { VStack } from '../vstack';
import emptyList from './list-empty.png';

export interface EmptyStateProps {
  alt?: string;
  title?: string;
  description: string | string[];
  image?: string;
  imageClassName?: string;
  /** Clases de la columna raiz, sobre las de por defecto */
  className?: string;
  /** Clases de cada linea de la descripcion, sobre el texto secundario centrado */
  descriptionClassName?: string;
  buttonText?: string;
  buttonVariant?: ButtonVariant;
  buttonAction?: () => void;
}

const EmptyState = ({
  title,
  description,
  image = emptyList,
  imageClassName,
  className,
  descriptionClassName,
  alt,
  buttonText,
  buttonAction,
  buttonVariant = 'light',
}: EmptyStateProps) => {
  const lines = typeof description === 'string' ? [description] : description;

  return (
    <VStack className={cn('items-center gap-4', className)}>
      <Image
        src={image}
        size="none"
        alt={alt ?? title}
        className={cn('aspect-[350/350] w-full max-w-[250px]', imageClassName)}
      />

      <VStack className="items-center gap-2">
        {!!title && (
          <Text className={`${TEXT_TITLE} text-center font-medium`}>
            {title}
          </Text>
        )}

        <VStack className="items-center">
          {lines.map((line, index) => (
            <Text
              className={cn(
                'text-center text-typography-500',
                descriptionClassName,
              )}
              key={`line-${index}`}
            >
              {line}
            </Text>
          ))}
        </VStack>
      </VStack>
      {!!buttonText && (
        <VStack className="items-center">
          <Button
            variant={buttonVariant}
            onPress={buttonAction}
          >
            {buttonText}
          </Button>
        </VStack>
      )}
    </VStack>
  );
};

export { EmptyState };
