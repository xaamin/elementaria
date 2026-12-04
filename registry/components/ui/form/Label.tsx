import type { PropsWithChildren } from 'react';

import { FormControlLabel } from '@/components/z/form-control';

import { Text } from '../text';
import { TEXT_LABEL } from '../typography';

export type LabelProps = PropsWithChildren;

const Label = ({ children }: LabelProps) => {
  const isStringChild = typeof children;

  return (
    <FormControlLabel>
      {isStringChild === 'string' && (
        <Text className={TEXT_LABEL}>{children}</Text>
      )}
      {isStringChild !== 'string' && children}
    </FormControlLabel>
  );
};

export { Label };
