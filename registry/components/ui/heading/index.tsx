import { Heading as TheHeading } from '@/components/z/heading';

import { type TextVariantKeys, withFrozenProps } from '../primitive';
import type { HeadingProps } from './types';

const FrozenHeading = withFrozenProps<HeadingProps, TextVariantKeys>(
  TheHeading,
);

/**
 * El encabezado del tema con peso medio en lugar de la negrita de la
 * plantilla, para títulos menos pesados. `bold` y un peso propio en
 * `className` lo reemplazan (`tva` fusiona las clases y gana la última).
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
      className={`${weightClassName} ${className ?? ''}`.trim()}
    />
  );
};

export type { HeadingProps };

export { Heading };
