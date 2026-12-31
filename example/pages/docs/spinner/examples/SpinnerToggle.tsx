import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { VStack } from '@/components/ui/vstack';

export function SpinnerToggle() {
  const [animating, setAnimating] = useState(true);

  return (
    <VStack className="items-center gap-4">
      <Spinner
        size="large"
        animating={animating}
      />
      <Button
        size="sm"
        variant="light"
        className="self-center"
        onPress={() => setAnimating((value) => !value)}
      >
        {animating ? 'Detener' : 'Reanudar'}
      </Button>
    </VStack>
  );
}
