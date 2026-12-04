import { cn } from '@/components/cn';
import { Heading as TheHeading } from '@/components/z/heading';

import { type TextVariantKeys, withFrozenProps } from '../primitive';
import { TEXT_HEADING } from '../typography';
import type { HeadingProps } from './types';

const FrozenHeading = withFrozenProps<HeadingProps, TextVariantKeys>(
  TheHeading,
);

/**
 * El encabezado del tema con peso medio en lugar de la negrita de la
 * plantilla, para títulos menos pesados. `bold` y un peso propio en
 * `className` lo reemplazan (`tva` fusiona las clases y gana la última).
 * Sin `size` toma el tamaño de `--text-heading` (20 px) de la escala.
 */
const Heading = ({ className, bold, ...props }: HeadingProps) => {
  let weightClassName = 'font-medium';

  if (bold) {
    weightClassName = '';
  }

  return (
    <FrozenHeading
      {...props}
      bold={bold}
      className={cn(
        weightClassName,
        props.size === undefined && TEXT_HEADING,
        className,
      )}
    />
  );
};

export type { HeadingProps };

export { Heading };
