import { Text as TheText } from '@/components/z/text';

import { withDomTextProps } from '../dom-view-props';
import { type TextVariantKeys, withFrozenProps } from '../primitive';
import type { TextProps } from './types';

const FrozenText = withDomTextProps(
  withFrozenProps<TextProps, TextVariantKeys>(TheText),
);

/**
 * El texto del tema con tamaño `sm` por defecto en lugar del `md` de la
 * plantilla, para la densidad de las apps; `size` lo reemplaza.
 */
const Text = ({ size = 'sm', ...props }: TextProps) => {
  return (
    <FrozenText
      {...props}
      size={size}
    />
  );
};

export type { TextProps };

export { Text };
