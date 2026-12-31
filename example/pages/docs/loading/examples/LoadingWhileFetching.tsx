import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Loading } from '@/components/ui/loading';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function LoadingWhileFetching() {
  const [busy, setBusy] = useState(false);

  const [loaded, setLoaded] = useState(false);

  const load = () => {
    setBusy(true);

    setLoaded(false);

    setTimeout(() => {
      setBusy(false);

      setLoaded(true);
    }, 1500);
  };

  return (
    <VStack className="items-center gap-2">
      {busy && <Loading mode="relative" />}
      {loaded && <Text>12 facturas cargadas.</Text>}
      <Button
        size="sm"
        variant="light"
        className="self-center"
        disabled={busy}
        onPress={load}
      >
        Cargar facturas
      </Button>
    </VStack>
  );
}
