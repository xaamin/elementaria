import { useState } from 'react';

import { Input } from '@/components/ui/form';
import type { FileInputAsset, InputTextProps } from '@/components/ui/form';

export type InputPlaygroundProps = Omit<
  InputTextProps,
  'value' | 'onChangeText' | 'type'
> & { type?: InputTextProps['type'] | 'file' };

export function InputPlayground({ type, ...props }: InputPlaygroundProps) {
  const [value, setValue] = useState('');
  const [, setFiles] = useState<FileInputAsset[]>([]);

  if (type === 'file') {
    const {
      label,
      placeholder,
      size,
      isRequired,
      isDisabled,
      isReadOnly,
      isInvalid,
    } = props;

    return (
      <Input
        type="file"
        label={label}
        placeholder={placeholder}
        size={size}
        isRequired={isRequired}
        isDisabled={isDisabled}
        isReadOnly={isReadOnly}
        isInvalid={isInvalid}
        containerClassName="w-full max-w-sm"
        onChange={setFiles}
      />
    );
  }

  return (
    <Input
      {...props}
      type={type}
      containerClassName="w-full max-w-sm"
      value={value}
      onChangeText={setValue}
    />
  );
}
