import { EllipsisIcon } from 'lucide-react-native';
import { useState, type ElementType, type ReactNode } from 'react';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { platformAccessibilityProps } from '../accessibility';
import { HStack } from '../hstack';
import { NavDrawer, type NavDrawerClassNames } from './NavDrawer';
import { NavItemButton } from './NavItemButton';
import { useNavigationContext } from './NavigationProvider';
import { resolveNavigation } from './navigationClasses';
import type {
  NavGroup,
  NavItem,
  NavItemClassNames,
  NavNavigate,
  NavRenderItem,
  NavSize,
  NavStateClasses,
  NavTone,
} from './types';

/** Classes of the parts of a `TabBar`, over its defaults */
export interface TabBarClassNames extends NavItemClassNames {
  /** The bar: background, border, visibility (`md:hidden`) */
  root?: string;
  /** The «More» tab, over the classes of `item` */
  more?: NavStateClasses;
}

export interface TabBarProps {
  /** The most used destinations; better not more than four */
  items: NavItem[];
  /** The rest, in groups, in the drawer of «More»; without them there is no «More» */
  more?: NavGroup[];
  /** Tabs shown, counting «More»; the ones left over go first in its drawer */
  maxItems?: number;
  /** Labels below the icons; `true` by default */
  showLabels?: boolean;
  /** A count or content over «More», as unread notices inside it */
  moreBadge?: NavItem['badge'];
  /** Text of «More»; `more` of the texts by default */
  moreLabel?: string;
  /** Icon of «More»; three dots by default */
  moreIcon?: ElementType;
  /** Content at the top of the drawer of «More», above its items */
  moreHeader?: ReactNode;
  /** Colors of the active tab; `primary` by default */
  tone?: NavTone;
  size?: NavSize;
  classNames?: TabBarClassNames;
  /** Classes of the drawer of «More» */
  drawerClassNames?: NavDrawerClassNames;
  /** Draws each tab, «More» included (its `href` is `#more`); not the items of its drawer */
  renderItem?: NavRenderItem;
  /** Current route; the one of `NavigationProvider` by default */
  activeHref?: string;
  /** Navigates instead of `NavigationProvider` */
  onNavigate?: NavNavigate;
}

/**
 * The tabs at the bottom of a narrow screen: the most used destinations and,
 * with `more`, a «More» tab that opens the rest in a drawer. It takes its
 * place in the layout; hide it on wide screens with `classNames.root`.
 */
const TabBar = ({
  items,
  more = [],
  moreBadge,
  maxItems,
  showLabels = true,
  moreLabel,
  moreIcon = EllipsisIcon,
  moreHeader,
  tone = 'primary',
  size = 'md',
  classNames,
  drawerClassNames,
  renderItem,
  activeHref,
  onNavigate,
}: TabBarProps) => {
  const { more: moreText } = useElementariaLang();

  const [moreOpen, setMoreOpen] = useState(false);

  const adapter = useNavigationContext();

  const { active, navigate } = resolveNavigation(
    adapter,
    activeHref,
    onNavigate,
  );

  let shown = items;
  let groups = more;

  const tabsNeeded = items.length + (more.length > 0 ? 1 : 0);

  if (maxItems !== undefined && tabsNeeded > maxItems) {
    shown = items.slice(0, Math.max(maxItems - 1, 0));
    groups = [{ items: items.slice(shown.length) }, ...more];
  }

  const label = moreLabel ?? moreText;
  const hasMore = groups.some((group) => group.items.length > 0);
  const moreActive = groups.some((group) => group.items.some(active));

  const moreItem: NavItem = {
    href: '#more',
    label,
    icon: moreIcon,
    badge: moreBadge,
    classNames: { item: classNames?.more },
  };

  return (
    <>
      <HStack
        {...platformAccessibilityProps({ accessibilityRole: 'tablist' })}
        className={cn(
          'shrink-0 border-t border-outline-100 bg-background-50',
          classNames?.root,
        )}
      >
        {shown.map((item) => (
          <NavItemButton
            key={item.href}
            item={item}
            layout="tab"
            role="tab"
            active={active(item)}
            size={size}
            tone={tone}
            showLabel={showLabels}
            classNames={classNames}
            renderItem={renderItem}
            onPress={() => (item.onPress ? item.onPress() : navigate(item))}
          />
        ))}
        {hasMore && (
          <NavItemButton
            item={moreItem}
            layout="tab"
            role="tab"
            active={moreActive}
            size={size}
            tone={tone}
            showLabel={showLabels}
            classNames={classNames}
            renderItem={renderItem}
            onPress={() => setMoreOpen(true)}
          />
        )}
      </HStack>
      {hasMore && (
        <NavDrawer
          isOpen={moreOpen}
          onClose={() => setMoreOpen(false)}
          title={label}
          header={moreHeader}
          groups={groups}
          classNames={drawerClassNames}
          activeHref={activeHref}
          onNavigate={onNavigate}
        />
      )}
    </>
  );
};

export { TabBar };
