import type {
  ComponentPropsWithoutRef,
  ComponentRef,
  ReactNode,
  RefAttributes,
} from 'react';
import { forwardRef } from 'react';
import type { View } from 'react-native';

import { cn } from '@/components/cn';
import {
  Progress as TheProgress,
  ProgressFilledTrack as TheProgressFilledTrack,
} from '@/components/z/progress';

import { accessibleName } from '../accessibility';
import { withFrozenProps } from '../primitive';
import { Text } from '../text';
import { VStack } from '../vstack';

type ViewProps = ComponentPropsWithoutRef<typeof View>;

type ProgressRootProps = ViewProps & {
  value?: number;
  min?: number;
  max?: number;
  orientation?: string | number;
} & RefAttributes<ComponentRef<typeof View>>;

export type ProgressFilledTrackProps = ViewProps &
  RefAttributes<ComponentRef<typeof View>>;

export type ProgressSize = 'sm' | 'md' | 'lg';

export type ProgressOrientation = 'horizontal' | 'vertical';

export interface ProgressProps
  extends
    Omit<ViewProps, 'children'>,
    RefAttributes<ComponentRef<typeof View>> {
  /** Valor actual entre `min` y `max`; fuera del rango se dibuja vacia o llena */
  value?: number;
  /** Por defecto `0` */
  min?: number;
  /** Por defecto `100` */
  max?: number;
  /** Por defecto `horizontal` */
  orientation?: ProgressOrientation;
  /** Grosor de la barra; por defecto `md` */
  size?: ProgressSize;
  /**
   * Un texto se muestra sobre la barra y la nombra; cualquier otro nodo se
   * dibuja dentro de ella en lugar del relleno por defecto
   * (`Progress.FilledTrack`)
   */
  children?: ReactNode;
  /** Clases del relleno por defecto, como su color */
  filledTrackClassName?: string;
  /** Clases del contenedor de la etiqueta y la barra, si hay etiqueta */
  containerClassName?: string;
}

const ProgressRoot = withFrozenProps<ProgressRootProps, 'orientation'>(
  TheProgress,
);

const FilledTrackPrimitive = withFrozenProps<ProgressFilledTrackProps>(
  TheProgressFilledTrack,
);

/** El grosor de cada tamano en cada orientacion */
const SIZE_CLASSES: Record<
  ProgressOrientation,
  Record<ProgressSize, string>
> = {
  horizontal: { sm: 'h-1', md: 'h-2', lg: 'h-3' },
  vertical: { sm: 'w-1', md: 'w-2', lg: 'w-3' },
};

/** El relleno de la barra: su largo sale del valor de `Progress` */
const ProgressFilledTrack = forwardRef<
  ComponentRef<typeof View>,
  Omit<ProgressFilledTrackProps, 'ref'>
>(function ProgressFilledTrack({ className, ...props }, ref) {
  return (
    <FilledTrackPrimitive
      {...props}
      ref={ref}
      className={cn('rounded-full', className)}
    />
  );
});

/**
 * Barra de progreso determinada. La primitiva ya se anuncia como
 * `progressbar` con su valor en porcentaje; aqui recibe su nombre accesible
 * (`aria-label`, `accessibilityLabel` o el texto de `children`), sale del
 * orden de tabulacion (la primitiva usa `tabIndex={1}`) y dibuja el relleno
 * por defecto.
 */
const ProgressBase = forwardRef<
  ComponentRef<typeof View>,
  Omit<ProgressProps, 'ref'>
>(function Progress(
  {
    children,
    size = 'md',
    orientation = 'horizontal',
    className,
    filledTrackClassName,
    containerClassName,
    accessibilityLabel,
    'aria-label': ariaLabel,
    ...props
  },
  ref,
) {
  let label: string | undefined = undefined;

  if (typeof children === 'string' || typeof children === 'number') {
    label = String(children);
  }

  const name = accessibleName(
    { 'aria-label': ariaLabel, accessibilityLabel },
    label,
  );

  let track: ReactNode = (
    <ProgressFilledTrack className={filledTrackClassName} />
  );

  if (label === undefined && children !== undefined && children !== null) {
    track = children;
  }

  const sizeClasses =
    SIZE_CLASSES[orientation]?.[size] ?? SIZE_CLASSES.horizontal.md;

  const bar = (
    <ProgressRoot
      {...props}
      ref={ref}
      orientation={orientation}
      tabIndex={-1}
      aria-label={name}
      className={cn(sizeClasses, className)}
    >
      {track}
    </ProgressRoot>
  );

  if (label === undefined) {
    return bar;
  }

  return (
    <VStack className={cn('gap-1', containerClassName)}>
      <Text className="text-typography-700">{label}</Text>
      {bar}
    </VStack>
  );
});

ProgressBase.displayName = 'Progress';

export const Progress = Object.assign(ProgressBase, {
  FilledTrack: ProgressFilledTrack,
});
