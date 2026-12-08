import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  XIcon,
} from 'lucide-react-native';
import { useEffect, useRef, type ElementType } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  type LayoutChangeEvent,
} from 'react-native';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { platformAccessibilityProps } from '../accessibility';
import { Box } from '../box';
import { Button } from '../button';
import { HStack } from '../hstack';
import { Icon } from '../icon';
import { Text } from '../text';
import { TEXT_LABEL } from '../typography';
import { VStack } from '../vstack';
import type { ToastAction, ToasterVariant, ToastOptions } from './types';

/** Where the card is in the stack: its distance to the edge, its size and whether it shows */
export type ToastCardTarget = {
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
};

export type ToastCardProps = {
  id: string;
  options: ToastOptions;
  /** Resolved time on screen; `null` waits for the user */
  duration: number | null;
  /** Edge the stack grows from */
  anchor: 'top' | 'bottom';
  target: ToastCardTarget;
  /** Hovered, expanded or with its detail open: the time stops */
  paused: boolean;
  leaving: boolean;
  /** Only the cards in sight take presses */
  interactive: boolean;
  onMeasure: (id: string, height: number) => void;
  onPress: (id: string) => void;
  onDismiss: (id: string) => void;
  onRemoved: (id: string) => void;
  onOpenDetail: (id: string) => void;
};

const NATIVE_DRIVER = Platform.OS !== 'web';

/** How far a card travels when it comes in or leaves */
const TRAVEL = 24;

const ICONS: Record<
  ToasterVariant,
  { icon: ElementType; className: string } | null
> = {
  neutral: null,
  success: { icon: CircleCheckIcon, className: 'text-success-600' },
  danger: { icon: CircleAlertIcon, className: 'text-error-600' },
  warning: { icon: TriangleAlertIcon, className: 'text-warning-600' },
  info: { icon: InfoIcon, className: 'text-info-600' },
};

/**
 * A notification of the stack: it comes in from its edge, moves to the place
 * the stack gives it and leaves when the user presses it or closes it, or when
 * its time runs out. Its time stops while `paused`.
 */
const ToastCard = ({
  id,
  options,
  duration,
  anchor,
  target,
  paused,
  leaving,
  interactive,
  onMeasure,
  onPress,
  onDismiss,
  onRemoved,
  onOpenDetail,
}: ToastCardProps) => {
  const { close, viewDetails } = useElementariaLang();

  // Toward the outside of the screen: down from the bottom, up from the top
  const outward = anchor === 'bottom' ? TRAVEL : -TRAVEL;

  const y = useRef(new Animated.Value(target.y + outward)).current;

  const scale = useRef(new Animated.Value(target.scale)).current;

  const opacity = useRef(new Animated.Value(0)).current;

  const remaining = useRef(duration);

  // The leaving animation starts from the last place and tells the stack when it ends
  const latest = useRef({ y: target.y, onRemoved });

  latest.current = { y: target.y, onRemoved };

  const variant = options.variant ?? 'neutral';

  const icon = ICONS[variant];

  const dismissible = options.dismissible ?? true;

  useEffect(() => {
    if (leaving) {
      return;
    }

    Animated.parallel([
      Animated.spring(y, {
        toValue: target.y,
        friction: 9,
        tension: 80,
        useNativeDriver: NATIVE_DRIVER,
      }),
      Animated.spring(scale, {
        toValue: target.scale,
        friction: 9,
        tension: 80,
        useNativeDriver: NATIVE_DRIVER,
      }),
      Animated.timing(opacity, {
        toValue: target.opacity,
        duration: 180,
        useNativeDriver: NATIVE_DRIVER,
      }),
    ]).start();
  }, [leaving, target.y, target.scale, target.opacity, y, scale, opacity]);

  useEffect(() => {
    if (!leaving) {
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: NATIVE_DRIVER,
      }),
      Animated.timing(y, {
        toValue: latest.current.y + outward,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: NATIVE_DRIVER,
      }),
    ]).start(() => latest.current.onRemoved(id));
  }, [leaving, id, outward, opacity, y]);

  useEffect(() => {
    remaining.current = duration;
  }, [duration]);

  useEffect(() => {
    if (remaining.current === null || paused || leaving) {
      return;
    }

    const started = Date.now();

    const timer = setTimeout(() => onDismiss(id), remaining.current);

    return () => {
      clearTimeout(timer);

      if (remaining.current !== null) {
        remaining.current = Math.max(
          remaining.current - (Date.now() - started),
          0,
        );
      }
    };
  }, [paused, leaving, duration, id, onDismiss]);

  const measure = (event: LayoutChangeEvent) => {
    onMeasure(id, event.nativeEvent.layout.height);
  };

  const actions = [
    ...(options.action ? [options.action] : []),
    ...(options.actions ?? []),
  ];

  const runAction = (action: ToastAction) => {
    action.onPress();
    onDismiss(id);
  };

  return (
    <Animated.View
      pointerEvents={interactive && !leaving ? 'auto' : 'none'}
      onLayout={measure}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [anchor]: 0,
        zIndex: target.zIndex,
        opacity,
        transformOrigin: anchor,
        transform: [{ translateY: y }, { scale }],
      }}
    >
      <Pressable
        {...platformAccessibilityProps({
          role: variant === 'danger' ? 'alert' : 'status',
          accessibilityLiveRegion:
            variant === 'danger' ? 'assertive' : 'polite',
        })}
        onPress={() => onPress(id)}
        className="w-full select-none rounded-xl border border-outline-200 bg-background-0 p-3 shadow-lg web:cursor-pointer"
      >
        <HStack className="items-start gap-3">
          {!!icon && (
            <Icon
              as={icon.icon}
              size={20}
              className={cn('mt-0.5', icon.className)}
            />
          )}

          <VStack className="flex-1 gap-1">
            <Text className={cn(TEXT_LABEL, 'font-medium text-typography-900')}>
              {options.title}
            </Text>

            {!!options.description && (
              <Text
                numberOfLines={3}
                className="text-sm text-typography-600"
              >
                {options.description}
              </Text>
            )}

            {(actions.length > 0 || !!options.detail) && (
              <HStack className="mt-1 flex-wrap gap-1.5">
                {actions.map((action) => (
                  <Button
                    key={action.label}
                    size="xs"
                    variant="light"
                    accessibilityLabel={action.accessibilityLabel}
                    onPress={() => runAction(action)}
                  >
                    {!!action.icon && <Button.Icon as={action.icon} />}
                    <Button.Text>{action.label}</Button.Text>
                  </Button>
                ))}

                {!!options.detail && (
                  <Button
                    size="xs"
                    variant="light"
                    onPress={() => onOpenDetail(id)}
                  >
                    {viewDetails}
                  </Button>
                )}
              </HStack>
            )}
          </VStack>

          {dismissible && (
            <Box className="-mr-1 -mt-1">
              <Button
                size="xs"
                variant="ghost"
                icon
                accessibilityLabel={close}
                onPress={() => onDismiss(id)}
              >
                <Button.Icon as={XIcon} />
              </Button>
            </Box>
          )}
        </HStack>
      </Pressable>
    </Animated.View>
  );
};

export { ToastCard };
