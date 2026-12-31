import { useState } from 'react';

import { Input } from '@/components/ui/form';
import { Text } from '@/components/ui/text';

export function InputWithSlot() {
  const [amount, setAmount] = useState('');

  return (
    <Input
      label="Importe"
      placeholder="0.00"
      keyboardType="decimal-pad"
      containerClassName="w-full max-w-sm"
      value={amount}
      onChangeText={setAmount}
    >
      <Text className="pr-3 text-typography-500">MXN</Text>
    </Input>
  );
}
