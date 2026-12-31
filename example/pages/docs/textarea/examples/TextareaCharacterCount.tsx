import { useState } from 'react';

import { Textarea } from '@/components/ui/form';

const maxLength = 200;

export function TextareaCharacterCount() {
  const [description, setDescription] = useState('');

  return (
    <Textarea
      label="Descripcion"
      placeholder="Describe el producto"
      helpText={`${description.length}/${maxLength} caracteres`}
      maxLength={maxLength}
      containerClassName="w-full max-w-sm"
      value={description}
      onChangeText={setDescription}
    />
  );
}
