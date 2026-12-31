import { useState } from 'react';

import { Button } from '@/components/ui/button';

export function ButtonLoading() {
  const [busy, setBusy] = useState(false);

  const save = () => {
    setBusy(true);

    setTimeout(() => setBusy(false), 1500);
  };

  return (
    <Button
      size="sm"
      className="self-center"
      indeterminate={busy}
      onPress={save}
    >
      {busy ? 'Guardando...' : 'Guardar'}
    </Button>
  );
}
