import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ElementType,
} from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Circle, Svg } from 'react-native-svg';

import { cn } from '@/components/cn';
import {
  useFloatingDrag,
  type FloatingPosition,
} from '@/components/hooks/useFloatingDrag';

import { platformAccessibilityProps } from '../accessibility';
import { Icon } from '../icon';
import { Text } from '../text';
import { useToasterAvoid } from '../toaster/useToasterAvoid';
import { OUTLINE_CLASSES, SOFT_CLASSES } from '../variants';

/** The state the button and its count tell */
export type FabTone = 'neutral' | 'success' | 'warning' | 'danger';

export type FabBadgeVariant = FabTone;

/** Where the button rests: the edge it sticks to and its distance to the bottom */
export type FabPosition = FloatingPosition;

export interface FabProps {
  /** Accessible name of the button; say what it opens and its state */
  accessibilityLabel: string;
  /** Icon component, for example one of `lucide-react-native` */
  icon?: ElementType;
  onPress?: () => void;
  /** When the pointer goes over the button or it gets focus (web) */
  onHoverIn?: () => void;
  /** Holding the button still for `delayLongPress` ms (500 by default); it does not press it */
  onLongPress?: () => void;
  delayLongPress?: number;
  /** Short text shown next to the button while the pointer is over it or it has focus (web) */
  label?: string;
  /** A count over the button; hidden with `0` or without it */
  badge?: number;
  /** Color of the count: `neutral` (default), `success`, `warning` or `danger` */
  badgeVariant?: FabBadgeVariant;
  /**
   * Color of the button, a shade lighter than its count: `neutral` (default,
   * the surface with a primary contour), `success`, `warning` or `danger`
   */
  variant?: FabTone;
  /**
   * The contour: a number from 0 to 100 fills it as a progress ring, `null`
   * spins it like a spinner (something is in progress); without it, a still
   * full contour
   */
  progress?: number | null;
  /** The user can drag it; it sticks to the nearest side edge when released */
  draggable?: boolean;
  /** Controlled position; use it with `onPositionChange` to keep it across screens */
  position?: FabPosition;
  /** Starting position when it is not controlled; bottom right by default */
  defaultPosition?: FabPosition;
  onPositionChange?: (position: FabPosition) => void;
  /** Classes of the button */
  className?: string;
}

const SIZE = 56;

const RING_WIDTH = 3;

/** Width of the button's border (`border`), which the ring covers */
const BORDER = 1;

const NATIVE_DRIVER = Platform.OS !== 'web';

// The button tells the state a shade lighter than its count (soft recipe of
// `Badge`): a `-50` fill and the contour and icon in the outline recipe
const TONE_CLASSES: Record<FabTone, { root: string; contour: string }> = {
  neutral: {
    root: 'bg-background-0 border-outline-200',
    contour: OUTLINE_CLASSES.primary.text,
  },
  success: {
    root: 'bg-success-50 border-success-300',
    contour: OUTLINE_CLASSES.success.text,
  },
  warning: {
    root: 'bg-warning-50 border-warning-300',
    contour: OUTLINE_CLASSES.warning.text,
  },
  danger: {
    root: 'bg-error-50 border-error-300',
    contour: OUTLINE_CLASSES.danger.text,
  },
};

/** The progress of the ring for `FabRing`, which `Icon` renders with the text color as `stroke` */
const RingContext = createContext<number | null | undefined>(undefined);

const RADIUS = (SIZE - RING_WIDTH) / 2 - 2;

const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** The contour: the track and the arc (a quarter while it spins, all of it when still) */
const FabRing = ({
  stroke = 'currentColor',
  style,
}: {
  stroke?: string;
  style?: StyleProp<ViewStyle>;
}) => {
  const progress = useContext(RingContext);

  let filled = 1;

  if (progress === null) {
    filled = 0.25;
  } else if (progress !== undefined) {
    filled = Math.min(Math.max(progress, 0), 100) / 100;
  }

  // On native `Icon` gives the color as `stroke`; on web it gives it as a class
  // in `style`, which the view applies so the circles take it as `currentColor`
  return (
    <View style={style}>
      <Svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
      >
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={stroke}
          strokeOpacity={0.3}
          strokeWidth={RING_WIDTH}
          fill="none"
        />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={stroke}
          strokeWidth={RING_WIDTH}
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={CIRCUMFERENCE * (1 - filled)}
          fill="none"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
    </View>
  );
};

/**
 * Floating action button over the content: an icon in a contour that spins
 * while something is in progress (or fills as a progress ring), and a count
 * whose color tells the state, with a label next to it on hover (web). With `draggable` the user can
 * move it out of the way: it sticks to the nearest side edge when released and
 * keeps its distance to the bottom. It fills its container, which must be
 * `relative` (every `View` is), without blocking the touches around it.
 * It pops in when it appears.
 */
const Fab = ({
  accessibilityLabel,
  icon,
  onPress,
  onHoverIn,
  onLongPress,
  delayLongPress,
  label,
  badge,
  badgeVariant = 'neutral',
  variant = 'neutral',
  progress,
  draggable = false,
  position,
  defaultPosition,
  onPositionChange,
  className,
}: FabProps) => {
  const [hovered, setHovered] = useState(false);

  const {
    current,
    bottom,
    sideStyle,
    onLayout,
    pan,
    panHandlers,
    pressStart,
    pressEndsDrag,
  } = useFloatingDrag({
    size: SIZE,
    draggable,
    position,
    defaultPosition,
    onPositionChange,
  });

  const scale = useRef(new Animated.Value(0)).current;

  const spin = useRef(new Animated.Value(0)).current;

  const spinning = progress === null;

  // The notifications go up above the button when it is on their side
  useToasterAvoid({ side: current.side, top: bottom + SIZE });

  useEffect(() => {
    // Shares the transform with the drag, which runs in JS
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      useNativeDriver: false,
    }).start();
  }, [scale]);

  useEffect(() => {
    if (!spinning) {
      return;
    }

    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: NATIVE_DRIVER,
      }),
    );

    loop.start();

    return () => {
      loop.stop();
      spin.setValue(0);
    };
  }, [spinning, spin]);

  const press = () => {
    if (pressEndsDrag()) {
      return;
    }

    onPress?.();
  };

  const showBadge = badge !== undefined && badge > 0;

  const showLabel = !!label && hovered;

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  let accessibilityValue: { min: number; max: number; now: number } | undefined;

  if (typeof progress === 'number') {
    accessibilityValue = {
      min: 0,
      max: 100,
      now: Math.round(Math.min(Math.max(progress, 0), 100)),
    };
  }

  return (
    // A `View`, not `Box`: on web `Box` is a plain `div` that ignores
    // `pointerEvents` and `onLayout`, and this layer covers the whole content
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      onLayout={onLayout}
    >
      <Animated.View
        {...panHandlers}
        style={{
          position: 'absolute',
          bottom,
          ...sideStyle,
          flexDirection: current.side === 'left' ? 'row' : 'row-reverse',
          alignItems: 'center',
          gap: 8,
          transform: [...pan.getTranslateTransform(), { scale }],
        }}
      >
        <Pressable
          {...platformAccessibilityProps({
            accessibilityRole: 'button',
            accessibilityLabel,
            accessibilityState: { busy: progress !== undefined },
            accessibilityValue,
          })}
          onPress={press}
          onPressIn={pressStart}
          onLongPress={onLongPress}
          delayLongPress={delayLongPress}
          onHoverIn={() => {
            setHovered(true);
            onHoverIn?.();
          }}
          onHoverOut={() => setHovered(false)}
          onFocus={() => {
            setHovered(true);
            onHoverIn?.();
          }}
          onBlur={() => setHovered(false)}
          style={{ width: SIZE, height: SIZE }}
          className={cn(
            'select-none items-center justify-center rounded-full border shadow-lg',
            'web:cursor-pointer data-[focus-visible=true]:web:ring-2 data-[focus-visible=true]:web:ring-indicator-primary',
            // The color of the icon, inherited by the contour as `currentColor` on web
            TONE_CLASSES[variant].root,
            TONE_CLASSES[variant].contour,
            className,
          )}
        >
          <Animated.View
            pointerEvents="none"
            // The exact size of the ring, over the 1px border: it spins on its center
            style={{
              position: 'absolute',
              top: -BORDER,
              left: -BORDER,
              width: SIZE,
              height: SIZE,
              transform: [{ rotate }],
            }}
          >
            <RingContext.Provider value={progress}>
              <Icon
                as={FabRing}
                width={SIZE}
                height={SIZE}
                className={TONE_CLASSES[variant].contour}
              />
            </RingContext.Provider>
          </Animated.View>

          <Icon
            as={icon}
            size={22}
            className={TONE_CLASSES[variant].contour}
          />

          {showBadge && (
            <View
              pointerEvents="none"
              className={cn(
                'absolute -right-1 -top-1 h-6 min-w-6 items-center justify-center rounded-full border px-1.5',
                SOFT_CLASSES[badgeVariant].root,
              )}
            >
              <Text
                className={cn(
                  'text-xs font-semibold',
                  SOFT_CLASSES[badgeVariant].text,
                )}
              >
                {String(badge)}
              </Text>
            </View>
          )}
        </Pressable>

        {showLabel && (
          <View
            pointerEvents="none"
            className="rounded-full border border-outline-200 bg-background-0 px-3 py-1.5 shadow-md"
          >
            <Text
              numberOfLines={1}
              className="text-sm text-typography-900"
            >
              {label}
            </Text>
          </View>
        )}
      </Animated.View>
    </View>
  );
};

export { Fab };
