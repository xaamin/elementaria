import { ReactNode, useEffect, useState } from 'react';

import { cn } from '@/components/cn';

import { Pressable } from '../pressable';
import { Text } from '../text';
import { View } from '../view';

export interface Tab {
  tabKey: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  label: ReactNode;
  content: ReactNode;
}

export interface TabsProps {
  tabs?: Tab[];
  /**
   * The active tab. Alone, it sets the initial tab (and a new truthy value
   * resyncs it); with `onChange`, the tab shown is always this one.
   */
  activeTab?: string;
  /**
   * Called with the `tabKey` of the tab the user selects. With `activeTab`
   * the component is controlled: the consumer updates `activeTab`.
   */
  onChange?: (tabKey: string) => void;
}

const EMPTY_TABS: Tab[] = [];

const TabItem = ({
  tab,
  isActive,
  onPress,
}: {
  tab: Omit<Tab, 'content'>;
  isActive: boolean;
  onPress: () => void;
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      className={cn(
        'flex-row items-center gap-2 px-4 py-3 border-b-2',
        isActive ? 'bg-primary-50 border-primary-500' : 'border-transparent',
      )}
    >
      {tab.leftIcon}
      <Text
        className={cn(
          'text-sm',
          isActive
            ? 'font-medium text-primary-700'
            : 'font-normal text-typography-600',
        )}
      >
        {tab.label}
      </Text>
      {tab.rightIcon}
    </Pressable>
  );
};

const Tabs = ({
  tabs = EMPTY_TABS,
  activeTab: initialActiveTab,
  onChange,
}: TabsProps) => {
  const [internalActiveTab, setActiveTab] = useState<string | undefined>(
    initialActiveTab,
  );

  const isControlled = !!onChange && initialActiveTab !== undefined;

  const activeTab = isControlled ? initialActiveTab : internalActiveTab;

  useEffect(() => {
    if (initialActiveTab) {
      setActiveTab(initialActiveTab);
    }
  }, [initialActiveTab]);

  const select = (tabKey: string) => {
    if (!isControlled) {
      setActiveTab(tabKey);
    }

    if (tabKey !== activeTab) {
      onChange?.(tabKey);
    }
  };

  return (
    <>
      <View
        accessibilityRole="tablist"
        className="flex-row gap-6 px-4 py-3 bg-background-0 border-b border-outline-100"
      >
        {tabs.map((tab) => (
          <TabItem
            key={tab.tabKey}
            tab={tab}
            isActive={activeTab === tab.tabKey}
            onPress={() => select(tab.tabKey)}
          />
        ))}
      </View>

      {tabs.find((tab) => tab.tabKey === activeTab)?.content}
    </>
  );
};

export { Tabs };
