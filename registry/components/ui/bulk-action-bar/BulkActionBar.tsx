import { XIcon } from 'lucide-react-native';
import type { ElementType } from 'react';
import { Platform } from 'react-native';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { platformAccessibilityProps } from '../accessibility';
import { Box } from '../box';
import { Button } from '../button';
import { HStack } from '../hstack';
import { Text } from '../text';
import { Tooltip } from '../tooltip';

export type BulkActionBarVariant = 'dark' | 'light';

export type BulkAction = {
  /** Key of the action; the `label` when omitted */
  id?: string;
  /** Icon component, for example one of `lucide-react-native` */
  icon: ElementType;
  /** Accessible name of the icon button and its tooltip on web */
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** Shows a spinner instead of the icon and blocks the button */
  loading?: boolean;
};

export interface BulkActionBarProps {
  /** Selected items; the bar is hidden with `0` */
  count: number;
  actions: BulkAction[];
  onClearSelection: () => void;
  /** Text of the count; `selectedCount(count)` of the texts by default */
  label?: string;
  /** Accessible name of the clear button; `clearSelection` by default */
  clearLabel?: string;
  /** Accessible name of the toolbar; `bulkActions` by default */
  accessibilityLabel?: string;
  /** `dark` (default) keeps a dark surface in both themes; `light` a white one */
  variant?: BulkActionBarVariant;
  /** Classes of the positioning container */
  className?: string;
}

const SURFACE_CLASSES: Record<BulkActionBarVariant, string> = {
  dark: 'bg-fixed-dark border-fixed-dark-hover',
  light: 'bg-fixed-light border-fixed-light-border',
};

const TEXT_CLASSES: Record<BulkActionBarVariant, string> = {
  dark: 'text-fixed-dark-foreground',
  light: 'text-fixed-light-foreground',
};

/** An icon button; on web its label also shows as a tooltip */
const BulkActionButton = ({
  icon,
  label,
  onPress,
  disabled,
  loading,
  variant,
}: BulkAction & { variant: BulkActionBarVariant }) => {
  const renderButton = (triggerProps: object = {}) => {
    return (
      <Button
        {...triggerProps}
        icon
        rounded
        size="xs"
        variant={variant}
        disabled={disabled}
        indeterminate={loading}
        accessibilityLabel={label}
        accessibilityState={{
          disabled: !!disabled || !!loading,
          busy: !!loading,
        }}
        className="border-0"
        onPress={onPress}
      >
        {!loading && (
          <Button.Icon
            as={icon}
            size={18}
          />
        )}
      </Button>
    );
  };

  if (Platform.OS !== 'web') {
    return renderButton();
  }

  return (
    <Tooltip
      placement="top"
      trigger={(triggerProps) => renderButton(triggerProps)}
    >
      <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip>
  );
};

/**
 * Floating bar with the actions over the selected items of a list: the
 * count, a button to clear the selection and one icon button per action.
 * It is absolute at the bottom of its container, which must be `relative`
 * and leave room below its content. Hidden when nothing is selected.
 */
const BulkActionBar = ({
  count,
  actions,
  onClearSelection,
  label,
  clearLabel,
  accessibilityLabel,
  variant = 'dark',
  className,
}: BulkActionBarProps) => {
  const { selectedCount, clearSelection, bulkActions } = useElementariaLang();

  if (count <= 0) {
    return null;
  }

  return (
    <Box
      pointerEvents="box-none"
      className={cn(
        'absolute bottom-3 left-0 right-0 items-center px-4',
        className,
      )}
    >
      <HStack
        {...platformAccessibilityProps({
          accessibilityRole: 'toolbar',
          accessibilityLabel: accessibilityLabel ?? bulkActions,
        })}
        className={cn(
          'w-full max-w-[500px] items-center gap-1 rounded-full border py-1.5 pl-2 pr-3 shadow-lg',
          SURFACE_CLASSES[variant],
        )}
      >
        <BulkActionButton
          icon={XIcon}
          label={clearLabel ?? clearSelection}
          variant={variant}
          onPress={onClearSelection}
        />

        <Text
          numberOfLines={1}
          className={cn('flex-1 font-medium', TEXT_CLASSES[variant])}
        >
          {label ?? selectedCount(count)}
        </Text>

        {actions.map((action) => (
          <BulkActionButton
            key={action.id ?? action.label}
            {...action}
            variant={variant}
          />
        ))}
      </HStack>
    </Box>
  );
};

export { BulkActionBar };
