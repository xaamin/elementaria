import { afterEach, expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';
import { useState } from 'react';
import { Dimensions } from 'react-native';

import { Text } from '@/components/ui/text';

import { type Column, DataTable, type SelectionChange } from './index';

type Row = { id: number; name: string };

const data: Row[] = [
  { id: 1, name: 'Uno' },
  { id: 2, name: 'Dos' },
];
const columns: Column<Row>[] = [{ name: 'Nombre', dataKey: 'name' }];
const partialMark = '"d":"M5 12h14"';

afterEach(() => {
  jest.restoreAllMocks();
});

function StatefulCell({ item, mounts }: { item: Row; mounts: number[] }) {
  const [mountId] = useState(() => {
    mounts.push(item.id);

    return mounts.length;
  });

  return <Text>{`celda ${item.id}:${mountId}`}</Text>;
}

test('selection is opt-in and only visible columns are rendered', async () => {
  await render(
    <DataTable
      columns={[...columns, { name: 'Oculta', dataKey: 'id', visible: false }]}
      data={data}
    />,
  );

  expect(screen.getByText('Nombre')).toBeOnTheScreen();
  expect(screen.getByText('Uno')).toBeOnTheScreen();
  expect(screen.getByText('Dos')).toBeOnTheScreen();
  expect(screen.queryByText('Oculta')).toBeNull();
  expect(screen.queryByText('1')).toBeNull();
  expect(screen.queryAllByRole('checkbox')).toHaveLength(0);
});

test('header reflects membership, selects the current data and clears', async () => {
  const onChange = jest.fn<(selection: SelectionChange<Row>) => void>();
  const user = userEvent.setup();

  await render(
    <DataTable
      columns={columns}
      data={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [1, 99], onChange }}
    />,
  );

  expect(
    screen.getByRole('checkbox', { name: 'Select all rows' }),
  ).not.toBeChecked();
  expect(
    JSON.stringify(
      screen.getByRole('checkbox', { name: 'Select all rows' }).toJSON(),
    ),
  ).toContain(partialMark);
  expect(screen.getByRole('checkbox', { name: 'Select row 1' })).toBeChecked();
  expect(
    screen.getByRole('checkbox', { name: 'Select row 2' }),
  ).not.toBeChecked();

  await user.press(screen.getByRole('checkbox', { name: 'Select all rows' }));

  expect(onChange).toHaveBeenLastCalledWith({
    selectedRowKeys: [1, 2],
    selectedRows: data,
  });

  await screen.rerender(
    <DataTable
      columns={columns}
      data={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [1, 2, 99], onChange }}
    />,
  );

  expect(
    screen.getByRole('checkbox', { name: 'Select all rows' }),
  ).toBeChecked();
  expect(
    JSON.stringify(
      screen.getByRole('checkbox', { name: 'Select all rows' }).toJSON(),
    ),
  ).not.toContain(partialMark);

  await user.press(screen.getByRole('checkbox', { name: 'Select all rows' }));

  expect(onChange).toHaveBeenLastCalledWith({
    selectedRowKeys: [],
    selectedRows: [],
  });

  await screen.rerender(
    <DataTable
      columns={columns}
      data={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [98, 99], onChange }}
    />,
  );

  expect(
    screen.getByRole('checkbox', { name: 'Select all rows' }),
  ).not.toBeChecked();
  expect(
    JSON.stringify(
      screen.getByRole('checkbox', { name: 'Select all rows' }).toJSON(),
    ),
  ).not.toContain(partialMark);

  await screen.rerender(
    <DataTable
      columns={columns}
      data={[]}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [], onChange }}
    />,
  );

  expect(
    screen.getByRole('checkbox', { name: 'Select all rows' }),
  ).toBeDisabled();
  expect(
    screen.getByRole('checkbox', { name: 'Select all rows' }),
  ).not.toBeChecked();

  await user.press(screen.getByRole('checkbox', { name: 'Select all rows' }));

  expect(onChange).toHaveBeenCalledTimes(2);
});

test('row changes deduplicate keys and track the current row objects', async () => {
  const onChange = jest.fn<(selection: SelectionChange<Row>) => void>();
  const user = userEvent.setup();

  await render(
    <DataTable
      columns={columns}
      data={data}
      rowKey={(item) => item.id}
      rowSelection={{ selectedRowKeys: [99, 1, 1], onChange }}
    />,
  );

  await user.press(screen.getByRole('checkbox', { name: 'Select row 2' }));

  expect(onChange).toHaveBeenLastCalledWith({
    selectedRowKeys: [99, 1, 2],
    selectedRows: data,
  });

  await screen.rerender(
    <DataTable
      columns={columns}
      data={data}
      rowKey={(item) => item.id}
      rowSelection={{ selectedRowKeys: [99, 1, 2], onChange }}
    />,
  );
  await user.press(screen.getByRole('checkbox', { name: 'Select row 1' }));

  expect(onChange).toHaveBeenLastCalledWith({
    selectedRowKeys: [99, 2],
    selectedRows: [data[1]],
  });
});

test('touches on the selection cell do not reach the row', async () => {
  const stopPropagation = jest.fn();

  await render(
    <DataTable
      columns={columns}
      data={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [], onChange: () => {} }}
    />,
  );

  fireEvent(
    screen.getByRole('checkbox', { name: 'Select row 1' }),
    'touchEnd',
    { stopPropagation },
  );

  expect(stopPropagation).toHaveBeenCalledTimes(1);
});

test('stable row keys preserve cell state when rows are reordered', async () => {
  const mounts: number[] = [];
  const statefulColumns: Column<Row>[] = [
    {
      name: 'Nombre',
      dataKey: 'name',
      cell: (_value, item) => (
        <StatefulCell
          item={item}
          mounts={mounts}
        />
      ),
    },
  ];
  const cells = () =>
    screen.getAllByText(/^celda /).map((cell) => cell.props.children);

  await render(
    <DataTable
      rowKey="id"
      columns={statefulColumns}
      data={data}
    />,
  );

  expect(cells()).toEqual(['celda 1:1', 'celda 2:2']);

  await screen.rerender(
    <DataTable
      rowKey="id"
      columns={statefulColumns}
      data={[...data].reverse()}
    />,
  );

  expect(cells()).toEqual(['celda 2:2', 'celda 1:1']);
  expect(mounts).toEqual([1, 2]);
});

test('disabled selection blocks every checkbox and keeps the selection', async () => {
  const onChange = jest.fn<(selection: SelectionChange<Row>) => void>();
  const user = userEvent.setup();

  await render(
    <DataTable
      columns={columns}
      data={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys: [1], disabled: true, onChange }}
    />,
  );

  const checkboxes = screen.getAllByRole('checkbox');

  expect(checkboxes).toHaveLength(3);

  for (const checkbox of checkboxes) {
    expect(checkbox).toBeDisabled();

    await user.press(checkbox);
  }

  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole('checkbox', { name: 'Select row 1' })).toBeChecked();
});

test('selection without a valid row key fails explicitly', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});

  await expect(
    render(
      // @ts-expect-error A selection without a key is invalid at the public boundary.
      <DataTable
        columns={columns}
        data={data}
        rowSelection={{ selectedRowKeys: [], onChange: () => {} }}
      />,
    ),
  ).rejects.toThrow(/DataTable: rowSelection requiere rowKey/);

  await expect(
    render(
      <DataTable
        columns={columns}
        data={data}
        rowKey="missing"
        rowSelection={{ selectedRowKeys: [], onChange: () => {} }}
      />,
    ),
  ).rejects.toThrow(/DataTable: rowKey debe producir/);
});

type Invoice = {
  id: number;
  uuid: string;
  issuer: string;
  total: string;
  status: string;
  internal: string;
};

const invoices: Invoice[] = [
  {
    id: 1,
    uuid: 'AAA-111',
    issuer: 'EKU9003173C9',
    total: '1,160.00 MXN',
    status: 'Valid',
    internal: 'not for cards',
  },
];

const invoiceColumns: Column<Invoice>[] = [
  { name: 'UUID', dataKey: 'uuid', card: 'title' },
  { name: 'Issuer', dataKey: 'issuer', card: 'meta' },
  { name: 'Total', dataKey: 'total', card: 'aside' },
  {
    name: 'Status',
    dataKey: 'status',
    card: 'badge',
    cell: (value) => <Text>{`Status: ${value}`}</Text>,
  },
  { name: 'Internal', dataKey: 'internal' },
];

const setWindowWidth = (width: number) => {
  Dimensions.set({
    window: { width, height: 900, scale: 1, fontScale: 1 },
    screen: { width, height: 900, scale: 1, fontScale: 1 },
  });
};

// Jest's window is 750 wide: the tests above draw the table, as before
afterEach(() => {
  setWindowWidth(750);
});

test('on a narrow screen each row is a card with the columns that have a place in it', async () => {
  setWindowWidth(390);

  await render(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      cards="mobile"
    />,
  );

  expect(screen.getByText('AAA-111')).toBeOnTheScreen();
  expect(screen.getByText('1,160.00 MXN')).toBeOnTheScreen();
  expect(screen.getByText('Status: Valid')).toBeOnTheScreen();
  expect(screen.getByText('Issuer')).toBeOnTheScreen();
  expect(screen.getByText('EKU9003173C9')).toBeOnTheScreen();
  expect(screen.queryByText('not for cards')).toBeNull();
  expect(screen.queryByText('UUID')).toBeNull();
});

test('on a wide screen the same columns stay a table', async () => {
  setWindowWidth(1280);

  await render(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      cards="mobile"
    />,
  );

  expect(screen.getByText('UUID')).toBeOnTheScreen();
  expect(screen.getByText('not for cards')).toBeOnTheScreen();
});

test('with cards always, a wide screen draws each card as a row with its media and named metas', async () => {
  setWindowWidth(1280);

  await render(
    <DataTable
      columns={[
        {
          name: 'Logo',
          dataKey: 'id',
          card: 'media',
          cell: (_value, item: Invoice) => (
            <Text>{`Logo of ${item.issuer}`}</Text>
          ),
        },
        ...invoiceColumns,
      ]}
      data={invoices}
      rowKey="id"
      cards="always"
    />,
  );

  expect(screen.getByText('Logo of EKU9003173C9')).toBeOnTheScreen();
  expect(screen.getByText('AAA-111')).toBeOnTheScreen();
  expect(screen.getByText('Issuer')).toBeOnTheScreen();
  expect(screen.getByText('EKU9003173C9')).toBeOnTheScreen();
  expect(screen.getByText('1,160.00 MXN')).toBeOnTheScreen();
  expect(screen.getByText('Status: Valid')).toBeOnTheScreen();
  // Without a table there are no headers nor the columns left out of the card
  expect(screen.queryByText('UUID')).toBeNull();
  expect(screen.queryByText('not for cards')).toBeNull();
});

test('renderCard draws each card as the consumer wants', async () => {
  setWindowWidth(390);

  await render(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      renderCard={(item) => <Text>{`${item.uuid} by ${item.issuer}`}</Text>}
    />,
  );

  expect(screen.getByText('AAA-111 by EKU9003173C9')).toBeOnTheScreen();
  expect(screen.queryByText('Issuer')).toBeNull();
});

test('a card selects its row', async () => {
  const onChange = jest.fn<(selection: SelectionChange<Invoice>) => void>();
  const user = userEvent.setup();

  setWindowWidth(390);

  await render(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      cards="always"
      rowSelection={{ selectedRowKeys: [], onChange }}
    />,
  );

  await user.press(screen.getByRole('checkbox', { name: 'Select row 1' }));

  expect(onChange).toHaveBeenCalledWith({
    selectedRowKeys: [1],
    selectedRows: invoices,
  });
});

test('the cards ask for the next page when their list reaches its end', async () => {
  const onLoadMore = jest.fn();
  const onPaginationChange = jest.fn();

  setWindowWidth(390);

  const { rerender } = await render(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      cards="mobile"
      pagination={{
        count: 1,
        currentPage: 1,
        perPage: 1,
        onPaginationChange,
      }}
      loadMore={{ hasMore: true, onLoadMore }}
    />,
  );

  expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();

  const endOfList = {
    nativeEvent: {
      contentOffset: { x: 0, y: 500 },
      contentSize: { width: 390, height: 600 },
      layoutMeasurement: { width: 390, height: 500 },
    },
  };

  // The list only knows its end once it has measured itself and its content
  const list = screen.getByTestId('data-table-cards');

  fireEvent(list, 'layout', {
    nativeEvent: { layout: { x: 0, y: 0, width: 390, height: 500 } },
  });
  fireEvent(list, 'contentSizeChange', 390, 600);
  fireEvent.scroll(list, endOfList);

  expect(onLoadMore).toHaveBeenCalledTimes(1);

  await rerender(
    <DataTable
      columns={invoiceColumns}
      data={invoices}
      rowKey="id"
      cards="mobile"
      loadMore={{ hasMore: false, onLoadMore }}
    />,
  );

  fireEvent.scroll(screen.getByTestId('data-table-cards'), endOfList);

  expect(onLoadMore).toHaveBeenCalledTimes(1);
  expect(onPaginationChange).not.toHaveBeenCalled();
});
