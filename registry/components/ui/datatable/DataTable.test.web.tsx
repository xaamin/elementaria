import { expect, jest, test } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  DataTable,
  type PaginationChange,
  type SelectionChange,
} from './index';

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

const pageSizeTable = (
  onPaginationChange: (change: PaginationChange) => void,
  perPageOptions?: number[],
) => (
  <DataTable
    columns={[{ name: 'Nombre', dataKey: 'name' }]}
    data={data}
    rowKey="id"
    pagination={{
      count: 2,
      currentPage: 3,
      perPage: 2,
      perPageOptions,
      onPaginationChange,
    }}
  />
);

test('choosing a page size asks for the first page with that size', async () => {
  const onPaginationChange = jest.fn<(change: PaginationChange) => void>();
  const user = userEvent.setup();

  render(pageSizeTable(onPaginationChange, [10, 25]));

  const sizes = screen.getByRole('combobox', { name: 'Rows per page' });

  // The current size is offered too, in order, although it is not an option
  expect(
    within(sizes)
      .getAllByRole('option')
      .map((option) => option.textContent)
      .filter((text) => /per page/.test(text ?? '')),
  ).toEqual(['2 per page', '10 per page', '25 per page']);

  await user.selectOptions(sizes, '25 per page');

  expect(onPaginationChange).toHaveBeenCalledTimes(1);
  expect(onPaginationChange).toHaveBeenCalledWith({ page: 1, perPage: 25 });
});

test('without page sizes the pagination has no select', () => {
  render(pageSizeTable(jest.fn()));

  expect(screen.queryByRole('combobox')).toBeNull();
  expect(screen.getByRole('button', { name: 'Next page' })).toBeTruthy();
});
