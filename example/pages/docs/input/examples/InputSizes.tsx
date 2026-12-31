import { useState } from 'react';

import { Input } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';

const sizes = ['sm', 'md', 'lg', 'xl'];

export function InputSizes() {
  const [text, setText] = useState('');

  return (
    <VStack className="w-full max-w-sm gap-4">
      {sizes.map((size) => (
        <Input
          key={size}
          size={size}
          placeholder={`Tamano ${size}`}
          accessibilityLabel={`Campo ${size}`}
          value={text}
          onChangeText={setText}
        />
      ))}
    </VStack>
  );
}
