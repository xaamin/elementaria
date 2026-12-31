import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { VStack } from '@/components/ui/vstack';

export function ButtonGroupConditional() {
  const [canDelete, setCanDelete] = useState(false);

  return (
    <VStack className="items-center gap-3">
      <ButtonGroup>
        <Button
          variant="secondary"
          size="sm"
          outline
        >
          Ver
        </Button>
        <Button
          variant="secondary"
          size="sm"
          outline
        >
          Editar
        </Button>
        {canDelete && (
          <Button
            variant="danger"
            size="sm"
            outline
          >
            Eliminar
          </Button>
        )}
      </ButtonGroup>
      <Button
        variant="link"
        size="xs"
        className="self-center"
        onPress={() => setCanDelete((value) => !value)}
      >
        {canDelete ? 'Ocultar Eliminar' : 'Mostrar Eliminar'}
      </Button>
    </VStack>
  );
}
