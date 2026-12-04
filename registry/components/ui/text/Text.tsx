import { cn } from '@/components/cn';
import { Text as TheText } from '@/components/z/text';

import { withDomTextProps } from '../dom-view-props';
import { type TextVariantKeys, withFrozenProps } from '../primitive';
import { TEXT_BODY } from '../typography';
import type { TextProps } from './types';

const FrozenText = withDomTextProps(
  withFrozenProps<TextProps, TextVariantKeys>(TheText),
);

/**
 * El texto del tema. Sin `size` toma el tamaño del cuerpo de la escala
 * (`--text-body`, 14 px) en lugar del `md` de la plantilla; `size` o una
 * clase de tamaño en `className` lo reemplazan. Con `sub` conserva el `sm`
 * de antes para que su `text-xs` siga mandando.
 */
const Text = ({ size, className, ...props }: TextProps) => {
  if (size === undefined && !props.sub) {
    return (
      <FrozenText
        {...props}
        className={cn(TEXT_BODY, className)}
      />
    );
  }

  return (
    <FrozenText
      {...props}
      size={size ?? 'sm'}
      className={className}
    />
  );
};

export type { TextProps };

export { Text };
