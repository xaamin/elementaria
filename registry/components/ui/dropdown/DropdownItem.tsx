import { PropsWithChildren, ReactNode } from 'react';

import { MenuItem } from '@/components/z/menu';

export interface DropdownItemProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  disabled?: boolean;
  eventKey?: string | number;
  onClick?: (event: any) => void;
  onSelect?: (event: any) => void;
  href?: string;
  className?: string;
  onPress?: () => void;
  closeOnSelect?: boolean;
  /** Text to select the item by typing; by default, the one it shows */
  textValue?: string;
}

export const DropdownItem = (props: PropsWithChildren<DropdownItemProps>) => {
  return <MenuItem {...props} />;
};
