import { Children, ReactNode, type ComponentProps } from 'react';
import type { Pressable as RNPressable } from 'react-native';

import { Pressable as ThePressable } from '@/components/z/pressable';

import { withFrozenProps } from '../primitive';
import { Text } from '../text';

export type PressableProps = ComponentProps<typeof RNPressable>;

const Pressable = withFrozenProps<PressableProps>((props) => {
  const renderChildren = () => {
    const children = props.children;

    if (typeof children === 'function') {
      return children;
    }

    const childArray = Children.toArray(children);
    const isText = (child: ReactNode) =>
      typeof child === 'string' || typeof child === 'number';

    if (childArray.length > 0 && childArray.every(isText)) {
      return <Text>{childArray}</Text>;
    }

    return childArray;
  };

  return <ThePressable {...props}>{renderChildren()}</ThePressable>;
});

export { Pressable };
