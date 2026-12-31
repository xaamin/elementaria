import { useState } from 'react';

import { Textarea } from '@/components/ui/form';

export function TextareaBasic() {
  const [notes, setNotes] = useState('');

  return (
    <Textarea
      label="Notas"
      placeholder="Agrega informacion adicional"
      containerClassName="w-full max-w-sm"
      value={notes}
      onChangeText={setNotes}
    />
  );
}
