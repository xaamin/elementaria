import { useState } from 'react';

import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { Portal } from '@/components/ui/portal';
import { Spinner } from '@/components/ui/spinner';

export function PortalConditional() {
  const [busy, setBusy] = useState(false);

  const load = () => {
    setBusy(true);

    setTimeout(() => setBusy(false), 1500);
  };

  return (
    <>
      <Button
        className="self-center"
        onPress={load}
      >
        Cargar datos
      </Button>
      {busy && (
        <Portal isOpen>
          <Box className="absolute inset-0 items-center justify-center">
            <Spinner size="large" />
          </Box>
        </Portal>
      )}
    </>
  );
}
