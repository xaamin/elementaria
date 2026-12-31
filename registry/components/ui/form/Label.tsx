import type { PropsWithChildren } from 'react';

import { isTextChildren } from '@/components/lib/textChildren';
import { FormControlLabel } from '@/components/z/form-control';

import { Text } from '../text';
import { TEXT_LABEL } from '../typography';

export type LabelProps = PropsWithChildren;

const Label = ({ children }: LabelProps) => {
  const isText = isTextChildren(children);

  return (
    <FormControlLabel>
      {isText && <Text className={TEXT_LABEL}>{children}</Text>}
      {!isText && children}
    </FormControlLabel>
  );
};

export { Label };
