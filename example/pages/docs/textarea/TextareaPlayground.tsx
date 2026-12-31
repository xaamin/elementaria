import { useState } from 'react';

import { Textarea } from '@/components/ui/form';
import type { TextareaProps } from '@/components/ui/form';

export type TextareaPlaygroundProps = Omit<
  TextareaProps,
  'value' | 'onChangeText'
>;

export function TextareaPlayground(props: TextareaPlaygroundProps) {
  const [value, setValue] = useState('');

  return (
    <Textarea
      {...props}
      containerClassName="w-full max-w-sm"
      value={value}
      onChangeText={setValue}
    />
  );
}
