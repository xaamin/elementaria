import { useState } from 'react';

import { Checkbox } from '@/components/ui/form';
import type { CheckboxProps } from '@/components/ui/form';

export type CheckboxPlaygroundProps = Omit<
  CheckboxProps,
  'isChecked' | 'onChange'
>;

export function CheckboxPlayground(props: CheckboxPlaygroundProps) {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      {...props}
      containerClassName="grow-0"
      isChecked={checked}
      onChange={setChecked}
    />
  );
}
