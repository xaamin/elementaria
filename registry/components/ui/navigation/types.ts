import type { ElementType, ReactNode } from 'react';

import type { ToneVariant } from '../variants';

/**
 * Classes of a part of an item: one string for every state, or one per state.
 * The states merge in this order, so the later ones win: `base`, `hover`
 * (web only), `pressed`, `active` and `disabled`. Write complete, literal
 * classes (`bg-emerald-600`) so NativeWind detects them.
 */
export type NavStateClasses =
  | string
  | {
      base?: string;
      hover?: string;
      pressed?: string;
      active?: string;
      disabled?: string;
    };

/** The state of an item, given to `renderItem` */
export interface NavItemState {
  /** Its `href` is the current route or contains it */
  active: boolean;
  /** The pointer is over it (web only) */
  hovered: boolean;
  pressed: boolean;
  disabled: boolean;
}

/** Classes of the parts of every item */
export interface NavItemClassNames {
  /** The pressable item: background, border, radius, padding */
  item?: NavStateClasses;
  icon?: NavStateClasses;
  label?: NavStateClasses;
  /** The badge over the icon */
  badge?: string;
  /** The text inside the badge */
  badgeText?: string;
}

/** A destination of the navigation */
export interface NavItem {
  /** Route it opens, such as `/invoices`; also decides when it is active */
  href: string;
  label: string;
  /** Icon component, for example one of `lucide-react-native` */
  icon?: ElementType;
  /** Icon while active; `icon` by default */
  activeIcon?: ElementType;
  /** Count or content over the icon; a count is also announced */
  badge?: number | ReactNode;
  disabled?: boolean;
  /** Accessible name; the `label` (and the count of the badge) by default */
  accessibilityLabel?: string;
  /** Classes of this item, over the ones of the component */
  classNames?: NavItemClassNames;
  /**
   * Does this instead of opening `href`, such as opening a panel; `href`
   * still identifies the item (use one that no route matches, as `#alerts`)
   */
  onPress?: () => void;
}

/** Items shown together; groups are separated from each other */
export interface NavGroup {
  /** Title of the group, shown where the component shows group labels */
  label?: string;
  items: NavItem[];
}

export type NavSize = 'sm' | 'md' | 'lg';

export type NavTone = ToneVariant;

/** Draws the content of an item; navigation and accessibility stay in the component */
export type NavRenderItem = (item: NavItem, state: NavItemState) => ReactNode;

/** Navigates to a route; receives the pressed item too */
export type NavNavigate = (href: string, item: NavItem) => void;
