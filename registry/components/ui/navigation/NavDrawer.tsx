import { Fragment, type ReactNode } from 'react';

import { cn } from '@/components/cn';

import { Divider } from '../divider';
import { Drawer, type DrawerProps } from '../drawer';
import { Heading } from '../heading';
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

/** Classes of the parts of a `NavDrawer`, over its defaults */
export interface NavDrawerClassNames extends NavItemClassNames {
  /** The panel of the drawer, such as `max-w-[400px]` */
  content?: string;
  title?: string;
  /** The column with the groups */
  body?: string;
  group?: string;
  groupLabel?: string;
  divider?: string;
}

export interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  /** Each group goes separated from the previous one */
  groups: NavGroup[];
  /** Side it opens from; `left` by default */
  anchor?: DrawerProps['anchor'];
  /** Width of the drawer; `lg` by default */
  drawerSize?: DrawerProps['size'];
  /** Colors of the active item; `neutral` by default */
  tone?: NavTone;
  /** Size of the items */
  size?: NavSize;
  /** Titles of the groups; hidden by default */
  showGroupLabels?: boolean;
  /** Before the groups, such as a selector of the active account */
  header?: ReactNode;
  /** After the groups */
  footer?: ReactNode;
  classNames?: NavDrawerClassNames;
  renderItem?: NavRenderItem;
  renderGroupLabel?: (group: NavGroup, index: number) => ReactNode;
  /** Current route; the one of `NavigationProvider` by default */
  activeHref?: string;
  /** Navigates instead of `NavigationProvider` */
  onNavigate?: NavNavigate;
}

/**
 * Destinations in a drawer, with their icon and label: the «More» of a
 * `TabBar`, or the menu of a narrow screen. Choosing one closes it.
 */
const NavDrawer = ({
  isOpen,
  onClose,
  title,
  groups,
  anchor = 'left',
  drawerSize = 'lg',
  tone = 'neutral',
  size = 'md',
  showGroupLabels = false,
  header,
  footer,
  classNames,
  renderItem,
  renderGroupLabel,
  activeHref,
  onNavigate,
}: NavDrawerProps) => {
  const adapter = useNavigationContext();

  const { active, navigate } = resolveNavigation(
    adapter,
    activeHref,
    onNavigate,
  );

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
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      anchor={anchor}
      size={drawerSize}
      contentClassName={classNames?.content}
    >
      <Drawer.Header>
        <Heading
          size="md"
          className={classNames?.title}
        >
          {title}
        </Heading>
      </Drawer.Header>
      <Drawer.Body>
        <VStack className={cn('gap-2', classNames?.body)}>
          {header}
          {groups.map((group, index) => (
            <Fragment key={group.label ?? index}>
              {index > 0 && <Divider className={classNames?.divider} />}
              <VStack className={cn('gap-1', classNames?.group)}>
                {showGroupLabels && renderLabel(group, index)}
                {group.items.map((item) => (
                  <NavItemButton
                    key={item.href}
                    item={item}
                    layout="row"
                    role="button"
                    active={active(item)}
                    size={size}
                    tone={tone}
                    classNames={classNames}
                    renderItem={renderItem}
                    onPress={() => {
                      onClose();

                      if (item.onPress) {
                        item.onPress();
                      } else {
                        navigate(item);
                      }
                    }}
                  />
                ))}
              </VStack>
            </Fragment>
          ))}
          {footer}
        </VStack>
      </Drawer.Body>
    </Drawer>
  );
};

export { NavDrawer };
