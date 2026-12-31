import { useState } from 'react';

import { Input } from '@/components/ui/form';

export function InputPassword() {
  const [password, setPassword] = useState('');

  return (
    <Input
      label="Contrasena"
      type="password"
      placeholder="Minimo 8 caracteres"
      containerClassName="w-full max-w-sm"
      value={password}
      onChangeText={setPassword}
    />
  );
}
