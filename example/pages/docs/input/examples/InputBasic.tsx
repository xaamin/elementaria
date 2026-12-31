import { useState } from 'react';

import { Input } from '@/components/ui/form';

export function InputBasic() {
  const [name, setName] = useState('');

  return (
    <Input
      label="Nombre"
      placeholder="Escribe tu nombre"
      containerClassName="w-full max-w-sm"
      value={name}
      onChangeText={setName}
    />
  );
}
