import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Loading } from '@/components/ui/loading';

export function LoadingFullScreen() {
  const [busy, setBusy] = useState(false);

  const save = () => {
    setBusy(true);

    setTimeout(() => setBusy(false), 2000);
  };

  return (
    <>
      {busy && <Loading />}
      <Button
        size="sm"
        className="self-center"
        indeterminate={busy}
        onPress={save}
      >
        Guardar cambios
      </Button>
    </>
  );
}
