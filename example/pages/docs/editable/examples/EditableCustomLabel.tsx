import { useState } from 'react';

import { Editable } from '@/components/ui/editable';
import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';

export function EditableCustomLabel() {
  const [title, setTitle] = useState('Presupuesto 2026');

  return (
    <VStack className="w-full max-w-md">
      <Editable
        key={title}
        label={<Heading size="lg">{title}</Heading>}
        value={title}
        placeholder="Titulo del presupuesto"
        onSave={setTitle}
      />
    </VStack>
  );
}
