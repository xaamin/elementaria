import { useState } from 'react';

import { Editable } from '@/components/ui/editable';
import { VStack } from '@/components/ui/vstack';

const validatePostalCode = (value: string) => {
  if (!/^\d{5}$/.test(value)) {
    return 'Debe tener 5 digitos';
  }
};

export function EditableValidation() {
  const [postalCode, setPostalCode] = useState('44100');

  return (
    <VStack className="w-full max-w-md">
      <Editable
        key={postalCode}
        label={postalCode}
        value={postalCode}
        validate={validatePostalCode}
        onSave={setPostalCode}
      />
    </VStack>
  );
}
