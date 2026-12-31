import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { DataTable, type SelectionChange } from './index';

jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

type Row = { id: number; name: string };

const data: Row[] = [
  { id: 1, name: 'Uno' },
  { id: 2, name: 'Dos' },
];

test('clicking a row checkbox selects it without activating the row', async () => {
  const onChange = jest.fn<(selection: SelectionChange<Row>) => void>();
  const onRowClick = jest.fn();
  const user = userEvent.setup();

  render(
    <DataTable
      columns={[{ name: 'Nombre', dataKey: 'name' }]}
      data={data}
      rowKey="id"
      onRow={() => ({ onClick: onRowClick })}
      rowSelection={{ selectedRowKeys: [], onChange }}
    />,
  );

  await user.click(screen.getByRole('checkbox', { name: 'Select row 1' }));

  expect(onChange).toHaveBeenLastCalledWith({
    selectedRowKeys: [1],
    selectedRows: [data[0]],
  });
  expect(onRowClick).not.toHaveBeenCalled();

  await user.click(screen.getByText('Dos'));

  expect(onRowClick).toHaveBeenCalledTimes(1);
});
