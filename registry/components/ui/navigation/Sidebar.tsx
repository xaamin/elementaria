import type { ReactNode } from 'react';

import { cn } from '@/components/cn';

import { Box } from '../box';
import { ScrollView } from '../scroll-view';
import { Text } from '../text';
import { VStack } from '../vstack';
import { NavItemButton } from './NavItemButton';
import { useNavigationContext } from './NavigationProvider';
import { resolveNavigation } from './navigationClasses';
import type {
  NavGroup,
  NavItemClassNames,
  NavNavigate,
  NavRenderItem,
  NavSize,
  NavTone,
} from './types';

export type SidebarVariant = 'mini' | 'expanded';

/** Classes of the parts of a `Sidebar`, over its defaults */
export interface SidebarClassNames extends NavItemClassNames {
  /** The bar: width, background, border, padding */
  root?: string;
  /** The scrollable column with the groups */
  content?: string;
  group?: string;
  groupLabel?: string;
  header?: string;
  footer?: string;
}

export interface SidebarProps {
  items: NavGroup[];
  /** `mini` (default) shows only the icons; `expanded` the icon and the label */
  variant?: SidebarVariant;
  /** Colors of the active item; `neutral` by default */
  tone?: NavTone;
  size?: NavSize;
  /** Titles of the groups; only `expanded` shows them by default */
  showGroupLabels?: boolean;
  /** Above the items, such as a logo */
  header?: ReactNode;
  /** At the bottom of the bar, such as the account menu */
  footer?: ReactNode;
  classNames?: SidebarClassNames;
  renderItem?: NavRenderItem;
  renderGroupLabel?: (group: NavGroup, index: number) => ReactNode;
  /** Current route; the one of `NavigationProvider` by default */
  activeHref?: string;
  /** Navigates instead of `NavigationProvider` */
  onNavigate?: NavNavigate;
}

const ROOT_CLASSES: Record<SidebarVariant, string> = {
  mini: 'h-full w-16 items-center border-r border-outline-100 bg-background-50 py-3',
  expanded:
    'h-full w-[260px] border-r border-outline-100 bg-background-50 py-3',
};

const CONTENT_CLASSES: Record<SidebarVariant, string> = {
  mini: 'items-center gap-1',
  expanded: 'gap-4 px-2',
};

const GROUP_CLASSES: Record<SidebarVariant, string> = {
  mini: 'w-full items-center gap-1',
  expanded: 'w-full gap-0.5',
};

const FOOTER_CLASSES: Record<SidebarVariant, string> = {
  mini: 'items-center',
  expanded: 'px-2',
};

/**
 * The side bar of an app: its destinations in groups, the active one marked
 * from the route of `NavigationProvider` (or `activeHref`). `mini` is a rail
 * of icons; `expanded` adds the labels and the titles of the groups.
 */
const Sidebar = ({
  items,
  variant = 'mini',
  tone = 'neutral',
  size = 'md',
  showGroupLabels,
  header,
  footer,
  classNames,
  renderItem,
  renderGroupLabel,
  activeHref,
  onNavigate,
}: SidebarProps) => {
  const adapter = useNavigationContext();

  const { active, navigate } = resolveNavigation(
    adapter,
    activeHref,
    onNavigate,
  );

  const groupLabels = showGroupLabels ?? variant === 'expanded';

  const renderLabel = (group: NavGroup, index: number) => {
    if (renderGroupLabel) {
      return renderGroupLabel(group, index);
    }

    if (!group.label) {
      return null;
    }

    return (
      <Text
        className={cn(
          'px-3 pb-1 text-sm text-typography-500',
          classNames?.groupLabel,
        )}
      >
        {group.label}
      </Text>
    );
  };

  return (
    <VStack className={cn(ROOT_CLASSES[variant], classNames?.root)}>
      {!!header && (
        <Box className={cn('w-full pb-3', classNames?.header)}>{header}</Box>
      )}

      <ScrollView
        className="w-full flex-1"
        contentContainerClassName={cn(
          CONTENT_CLASSES[variant],
          classNames?.content,
        )}
      >
        {items.map((group, index) => (
          <VStack
            key={group.label ?? index}
            className={cn(GROUP_CLASSES[variant], classNames?.group)}
          >
            {groupLabels && renderLabel(group, index)}
            {group.items.map((item) => (
              <NavItemButton
                key={item.href}
                item={item}
                layout={variant === 'mini' ? 'rail' : 'row'}
                role="button"
                active={active(item)}
                size={size}
                tone={tone}
                classNames={classNames}
                renderItem={renderItem}
                onPress={() => navigate(item)}
              />
            ))}
          </VStack>
        ))}
      </ScrollView>

      {!!footer && (
        <Box
          className={cn(
            'w-full pt-3',
            FOOTER_CLASSES[variant],
            classNames?.footer,
          )}
        >
          {footer}
        </Box>
      )}
    </VStack>
  );
};

export { Sidebar };
