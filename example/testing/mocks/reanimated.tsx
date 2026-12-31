/**
 * Mock de react-native-reanimated 4 para Jest.
 *
 * Reanimated depende del runtime nativo de react-native-worklets y su build
 * JS requiere DOM, así que no carga en jest-expo (ni con su mock oficial, que
 * importa el índice real). Este mock cubre solo la API que usan las
 * plantillas de `components/z`: los componentes animados se renderizan como
 * los de React Native, las animaciones de entrada/salida se ignoran y las
 * animaciones terminan de inmediato.
 */
import type { ComponentType } from 'react';
import { forwardRef, useReducer, useRef } from 'react';
import { FlatList, Image, ScrollView, Text, View } from 'react-native';

type LayoutAnimation = {
  duration: () => LayoutAnimation;
  delay: () => LayoutAnimation;
  easing: () => LayoutAnimation;
  withInitialValues: () => LayoutAnimation;
  springify: () => LayoutAnimation;
  damping: () => LayoutAnimation;
};

function layoutAnimation(): LayoutAnimation {
  const animation = {} as LayoutAnimation;

  const chain = () => animation;

  animation.duration = chain;
  animation.delay = chain;
  animation.easing = chain;
  animation.withInitialValues = chain;
  animation.springify = chain;
  animation.damping = chain;

  return animation;
}

function createAnimatedComponent<Props extends object>(
  Component: ComponentType<Props>,
) {
  return forwardRef<unknown, Props & Record<string, unknown>>(
    function AnimatedComponent({ entering, exiting, layout, ...props }, ref) {
      return (
        <Component
          {...(props as Props)}
          ref={ref}
        />
      );
    },
  );
}

function useSharedValue<Value>(initial: Value) {
  const [, rerender] = useReducer((count: number) => count + 1, 0);

  const shared = useRef<{ value: Value } | null>(null);

  if (shared.current === null) {
    let current = initial;

    shared.current = {
      get value() {
        return current;
      },
      set value(next: Value) {
        if (next !== current) {
          current = next;

          rerender();
        }
      },
    };
  }

  return shared.current;
}

function useAnimatedStyle<Style>(updater: () => Style) {
  return updater();
}

function withTiming<Value>(toValue: Value) {
  return toValue;
}

function interpolate(value: number, input: number[], output: number[]) {
  const [inputStart, inputEnd] = input;
  const [outputStart, outputEnd] = output;

  if (inputEnd === inputStart) {
    return outputStart;
  }

  const progress = (value - inputStart) / (inputEnd - inputStart);

  return outputStart + progress * (outputEnd - outputStart);
}

const identity = (value: number) => value;

const Easing = {
  linear: identity,
  cubic: identity,
  ease: identity,
  in: (easing: typeof identity) => easing,
  out: (easing: typeof identity) => easing,
  inOut: (easing: typeof identity) => easing,
};

const Animated = {
  View: createAnimatedComponent(View),
  Text: createAnimatedComponent(Text),
  Image: createAnimatedComponent(Image),
  ScrollView: createAnimatedComponent(ScrollView),
  FlatList: createAnimatedComponent(FlatList),
  createAnimatedComponent,
};

export default Animated;

export const FadeIn = layoutAnimation();
export const FadeOut = layoutAnimation();
export const ZoomIn = layoutAnimation();
export const ZoomOut = layoutAnimation();
export const SlideInDown = layoutAnimation();
export const SlideInLeft = layoutAnimation();
export const SlideInRight = layoutAnimation();
export const SlideInUp = layoutAnimation();
export const SlideOutDown = layoutAnimation();
export const SlideOutLeft = layoutAnimation();
export const SlideOutRight = layoutAnimation();
export const SlideOutUp = layoutAnimation();

export {
  createAnimatedComponent,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
};
