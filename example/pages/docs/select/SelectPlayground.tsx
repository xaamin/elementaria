import { useState } from 'react';

import { Select } from '@/components/ui/form';
import type { SelectProps } from '@/components/ui/form';

export type SelectPlaygroundProps = Omit<
  SelectProps,
  'value' | 'onValueChange' | 'onChange'
>;

export function SelectPlayground(props: SelectPlaygroundProps) {
  const [value, setValue] = useState('');

  return (
    <Select
      {...props}
      containerClassName="w-full max-w-sm"
      value={value}
      onValueChange={setValue}
    />
  );
}
