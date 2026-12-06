import { cn } from '@/components/cn';

import type { NavigationAdapter } from './NavigationProvider';
import type {
  NavItem,
  NavItemState,
  NavNavigate,
  NavSize,
  NavStateClasses,
  NavTone,
} from './types';

/** How an item is drawn: an icon in the mini sidebar, a row, or a tab of the bar */
export type NavItemLayout = 'rail' | 'row' | 'tab';

/**
 * The active colors of each tone: `surface` fills the item (sidebar and
 * drawer rows, not the tabs) and `content` colors its icon and label.
 * Literal classes so NativeWind detects them; the scales invert in dark mode.
 */
const TONE_CLASSES: Record<NavTone, { surface: string; content: string }> = {
  primary: { surface: 'bg-primary-50', content: 'text-primary-600' },
  secondary: { surface: 'bg-secondary-50', content: 'text-secondary-600' },
  success: { surface: 'bg-success-50', content: 'text-success-600' },
  danger: { surface: 'bg-error-50', content: 'text-error-600' },
  warning: { surface: 'bg-warning-50', content: 'text-warning-600' },
  info: { surface: 'bg-info-50', content: 'text-info-600' },
  dark: { surface: 'bg-fixed-dark', content: 'text-fixed-dark-foreground' },
  light: { surface: 'bg-fixed-light', content: 'text-fixed-light-foreground' },
  neutral: { surface: 'bg-background-100', content: 'text-typography-900' },
};

const SIZE_CLASSES: Record<
  NavSize,
  { rail: string; row: string; label: string; tabLabel: string }
> = {
  sm: {
    rail: 'h-10 w-10',
    row: 'min-h-10 py-2',
    label: 'text-sm',
    tabLabel: 'text-2xs',
  },
  md: {
    rail: 'h-12 w-12',
    row: 'min-h-12 py-2.5',
    label: 'text-md',
    tabLabel: 'text-xs',
  },
  lg: {
    rail: 'h-14 w-14',
    row: 'min-h-14 py-3',
    label: 'text-lg',
    tabLabel: 'text-sm',
  },
};

/** The size of `Icon` for each layout and size: the rail carries the biggest icons */
const ICON_SIZES: Record<NavItemLayout, Record<NavSize, string>> = {
  rail: { sm: 'lg', md: 'xl', lg: 'xl' },
  row: { sm: 'sm', md: 'md', lg: 'lg' },
  tab: { sm: 'md', md: 'lg', lg: 'xl' },
};

/** The size name of `Icon` for a layout and a size of the navigation */
export function navIconSize(layout: NavItemLayout, size: NavSize): string {
  return ICON_SIZES[layout][size];
}

/** The classes of one part for a state: the later states win */
export function stateClasses(
  value: NavStateClasses | undefined,
  { active, hovered, pressed, disabled }: NavItemState,
): string {
  if (!value) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  return cn(
    value.base,
    hovered && value.hover,
    pressed && value.pressed,
    active && value.active,
    disabled && value.disabled,
  );
}

/** The default classes of each part of an item, for its layout, size and tone */
export function defaultItemClasses(
  layout: NavItemLayout,
  size: NavSize,
  tone: NavTone,
): { item: NavStateClasses; icon: NavStateClasses; label: NavStateClasses } {
  const sizes = SIZE_CLASSES[size];
  const { surface, content } = TONE_CLASSES[tone];

  if (layout === 'tab') {
    return {
      item: {
        base: 'min-h-14 flex-1 items-center justify-center gap-1 px-1 py-2 web:cursor-pointer',
        disabled: 'opacity-50 web:cursor-not-allowed',
      },
      icon: { base: 'text-typography-500', active: content },
      label: {
        base: `${sizes.tabLabel} text-typography-600`,
        active: `font-semibold ${content}`,
      },
    };
  }

  if (layout === 'rail') {
    return {
      item: {
        base: `${sizes.rail} items-center justify-center rounded-xl web:cursor-pointer`,
        hover: 'bg-background-100',
        pressed: 'bg-background-100',
        active: surface,
        disabled: 'opacity-50 web:cursor-not-allowed',
      },
      icon: {
        base: 'text-typography-600',
        hover: 'text-typography-900',
        active: content,
      },
      label: '',
    };
  }

  return {
    item: {
      base: `${sizes.row} flex-row items-center gap-3 rounded-lg px-3 web:cursor-pointer`,
      hover: 'bg-background-100',
      pressed: 'bg-background-100',
      active: surface,
      disabled: 'opacity-50 web:cursor-not-allowed',
    },
    icon: {
      base: 'text-typography-600',
      hover: 'text-typography-900',
      active: content,
    },
    label: {
      base: `flex-1 ${sizes.label} text-typography-900`,
      active: `font-semibold ${content}`,
    },
  };
}

/**
 * An item is active when the route is its `href` or one of its subroutes.
 * Whole segments are compared: `/docs/button` does not activate
 * `/docs/button-group`.
 */
export function isNavItemActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Where an item reads the current route and how it navigates: the props of
 * the component (`activeHref`, `onNavigate`) win over the provider. Without
 * both, nothing is active and pressing does nothing.
 */
export function resolveNavigation(
  adapter: NavigationAdapter | null,
  activeHref: string | undefined,
  onNavigate: NavNavigate | undefined,
) {
  const pathname = activeHref ?? adapter?.pathname;
  const isActive = adapter?.isActive ?? isNavItemActive;

  const active = (item: NavItem) => {
    if (pathname === undefined) {
      return false;
    }

    return isActive(pathname, item.href);
  };

  const navigate = (item: NavItem) => {
    // Pressing the current route again does nothing; from a subroute it goes back to the item
    if (pathname === item.href) {
      return;
    }

    if (onNavigate) {
      onNavigate(item.href, item);
    } else if (adapter) {
      adapter.navigate(item.href);
    }
  };

  return { active, navigate };
}
