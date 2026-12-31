import { useState } from 'react';

import { Editable } from '@/components/ui/editable';
import { VStack } from '@/components/ui/vstack';

export function EditableBasic() {
  const [name, setName] = useState('Papeleria Central');

  return (
    <VStack className="w-full max-w-md">
      <Editable
        key={name}
        label={name}
        value={name}
        onSave={setName}
      />
    </VStack>
  );
}
