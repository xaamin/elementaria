import { Input, Select } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';

import type { ControlValue, PlaygroundControl as Control } from '../types';

export interface PlaygroundControlProps {
  control: Control;
  value: ControlValue;
  onChange: (value: ControlValue) => void;
}

export function PlaygroundControl({
  control,
  value,
  onChange,
}: PlaygroundControlProps) {
  if (control.type === 'boolean') {
    return (
      <Switch
        label={control.name}
        size="sm"
        containerClassName="justify-between"
        value={value === true}
        onChange={() => onChange(value !== true)}
      />
    );
  }

  if (control.type === 'select') {
    return (
      <Select
        label={control.name}
        value={String(value)}
        options={control.options.map((option) => ({
          value: option,
          label: option,
        }))}
        onChange={onChange}
      />
    );
  }

  return (
    <Input
      label={control.name}
      value={String(value)}
      onChangeText={onChange}
    />
  );
}
