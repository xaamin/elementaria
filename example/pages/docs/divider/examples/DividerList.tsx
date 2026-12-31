import { Fragment } from 'react';

import { Divider } from '@/components/ui/divider';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const rows = [
  { label: 'Subtotal', value: '$1,000.00' },
  { label: 'IVA', value: '$160.00' },
  { label: 'Total', value: '$1,160.00' },
];

export function DividerList() {
  return (
    <VStack className="w-72 rounded-lg border border-outline-200">
      {rows.map(({ label, value }, index) => (
        <Fragment key={label}>
          {index > 0 && <Divider />}
          <HStack className="justify-between p-3">
            <Text>{label}</Text>
            <Text bold>{value}</Text>
          </HStack>
        </Fragment>
      ))}
    </VStack>
  );
}
