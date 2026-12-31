import { forwardRef } from 'react';
import type {
  FunctionComponent,
  ElementType,
  JSXElementConstructor,
  ReactElement,
  RefAttributes,
} from 'react';
import type { Svg } from 'react-native-svg';

import {
  Icon as TheIcon,
  UIIcon as TheUIIcon,
  createIcon as theCreateIcon,
} from '@/components/z/icon';

import { withFrozenProps } from '../primitive';

export type IconProps = {
  height?: string | number;
  width?: string | number;
  fill?: string;
  color?: string;
  size?: string | number;
  stroke?: string;
  as?: ElementType;
  className?: string;
  classNameColor?: string;
  style?: any;
} & RefAttributes<Svg>;

export type UIIconProps = IconProps;

export type CreateIconOptions = {
  defaultProps?: any;
  type?: any;
  path?:
    | ReactElement<unknown, string | JSXElementConstructor<any>>
    | ReactElement<unknown, string | JSXElementConstructor<any>>[];
  viewBox?: string;
  d?: string;
  displayName?: string;
};

const FrozenIcon = withFrozenProps<IconProps, 'size'>(TheIcon);

/** The pixels of each named size, the same as the classes of the template */
const ICON_PIXELS: Record<string, number> = {
  '2xs': 12,
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
};

/**
 * Draws a named size with the `width` and `height` of the SVG, not with the
 * `h-*`/`w-*` classes of the template: lucide copies the `className` of the
 * icon to each of its shapes and, on web, those classes stretch a `rect` to
 * the whole icon (a `LayoutGrid` becomes lines). Its shapes keep their own
 * `width`, which wins over the one they inherit. `size={null}` keeps the
 * template from adding its `md` classes.
 */
const Icon = forwardRef<Svg, IconProps>(function Icon(
  { size = 'md', height, width, ...props },
  ref,
) {
  const pixels = typeof size === 'string' ? ICON_PIXELS[size] : undefined;

  if (pixels === undefined || height !== undefined || width !== undefined) {
    return (
      <FrozenIcon
        ref={ref}
        size={size}
        height={height}
        width={width}
        {...props}
      />
    );
  }

  return (
    <FrozenIcon
      ref={ref}
      size={null as unknown as string}
      height={pixels}
      width={pixels}
      {...props}
    />
  );
});

const UIIcon = withFrozenProps<UIIconProps, 'size'>(TheUIIcon);

const createIcon = (
  options: CreateIconOptions,
): FunctionComponent<UIIconProps> =>
  withFrozenProps<UIIconProps, 'size'>(theCreateIcon(options));

export { createIcon, Icon, UIIcon };
