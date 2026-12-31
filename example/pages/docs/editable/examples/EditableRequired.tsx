import { useState } from 'react';

import { Editable } from '@/components/ui/editable';
import { VStack } from '@/components/ui/vstack';

export function EditableRequired() {
  const [alias, setAlias] = useState('Sucursal norte');

  return (
    <VStack className="w-full max-w-md">
      <Editable
        key={alias}
        label={alias}
        value={alias}
        placeholder="Alias de la sucursal"
        required
        onSave={setAlias}
      />
    </VStack>
  );
}
