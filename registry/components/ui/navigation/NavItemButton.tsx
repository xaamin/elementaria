import { useState } from 'react';
import { Platform } from 'react-native';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { platformAccessibilityProps } from '../accessibility';
import { Box } from '../box';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { Text } from '../text';
import { Tooltip } from '../tooltip';
import {
  defaultItemClasses,
  navIconSize,
  stateClasses,
  type NavItemLayout,
} from './navigationClasses';
import type {
  NavItem,
  NavItemClassNames,
  NavItemState,
  NavRenderItem,
  NavSize,
  NavTone,
} from './types';

/** What `Tooltip` hands to the element that opens it */
interface TooltipTriggerProps {
  onPress?: () => void;
  onPressOut?: () => void;
  [prop: string]: unknown;
}

export interface NavItemButtonProps {
  item: NavItem;
  layout: NavItemLayout;
  active: boolean;
  onPress: () => void;
  size: NavSize;
  tone: NavTone;
  /** `tab` inside a `TabBar`; `button` elsewhere */
  role: 'tab' | 'button';
  /** Shows the label next to or below the icon; the `rail` only without an icon */
  showLabel?: boolean;
  /** The classes of the component; the ones of the item go over them */
  classNames?: NavItemClassNames;
  renderItem?: NavRenderItem;
}

/**
 * One destination of `Sidebar`, `TabBar` or `NavDrawer`: it navigates, marks
 * itself as selected and keeps its accessible name, also when `renderItem`
 * draws its content
 */
const NavItemButton = ({
  item,
  layout,
  active,
  onPress,
  size,
  tone,
  role,
  showLabel = true,
  classNames,
  renderItem,
}: NavItemButtonProps) => {
  const { navBadge } = useElementariaLang();

  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const disabled = !!item.disabled;
  const state: NavItemState = { active, hovered, pressed, disabled };
  const defaults = defaultItemClasses(layout, size, tone);
  const own = item.classNames;

  const part = (name: 'item' | 'icon' | 'label') =>
    cn(
      stateClasses(defaults[name], state),
      stateClasses(classNames?.[name], state),
      stateClasses(own?.[name], state),
    );

  const count = typeof item.badge === 'number' ? item.badge : undefined;
  const hasBadge = item.badge !== undefined && item.badge !== null;

  let name = item.label;

  if (item.accessibilityLabel) {
    name = item.accessibilityLabel;
  } else if (count !== undefined) {
    name = navBadge(item.label, count);
  }

  const icon = active && item.activeIcon ? item.activeIcon : item.icon;
  // The rail only shows icons; an item without one shows its label instead
  const labelShown = showLabel && (layout !== 'rail' || !icon);

  // Over the icon or, without one, after the label
  const badge = hasBadge && (
    <Box
      className={cn(
        'min-w-4 items-center justify-center rounded-full bg-error-600 px-1',
        { 'absolute -right-2 -top-1': !!icon },
        classNames?.badge,
        own?.badge,
      )}
    >
      {count !== undefined && (
        <Text
          className={cn(
            'text-2xs font-semibold text-typography-0',
            classNames?.badgeText,
            own?.badgeText,
          )}
        >
          {count > 99 ? '99+' : count}
        </Text>
      )}
      {count === undefined && item.badge}
    </Box>
  );

  const renderButton = (trigger: TooltipTriggerProps = {}) => (
    <Pressable
      {...trigger}
      {...platformAccessibilityProps({
        accessibilityRole: role,
        accessibilityLabel: name,
        accessibilityState: { selected: active, disabled },
      })}
      disabled={disabled}
      className={part('item')}
      onPress={() => {
        trigger.onPress?.();
        onPress();
      }}
      onPressIn={() => setPressed(true)}
      onPressOut={() => {
        trigger.onPressOut?.();
        setPressed(false);
      }}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
    >
      {!!renderItem && renderItem(item, state)}
      {!renderItem && !!icon && (
        <Box className="relative">
          <Icon
            as={icon}
            size={navIconSize(layout, size)}
            className={part('icon')}
          />
          {badge}
        </Box>
      )}
      {!renderItem && labelShown && (
        <Text
          numberOfLines={1}
          className={part('label')}
        >
          {item.label}
        </Text>
      )}
      {!renderItem && !icon && badge}
    </Pressable>
  );

  // Only the icon is seen: on web its name shows when the pointer is over it
  const withTooltip = Platform.OS === 'web' && !renderItem && !labelShown;

  if (!withTooltip) {
    return renderButton();
  }

  return (
    <Tooltip
      placement="right"
      openDelay={100}
      trigger={(triggerProps: TooltipTriggerProps) =>
        renderButton(triggerProps)
      }
    >
      <Tooltip.Content>{item.label}</Tooltip.Content>
    </Tooltip>
  );
};

export { NavItemButton };
