import { isWeb } from '@gluestack-ui/utils/nativewind-utils';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react-native';
import { Fragment, type ReactNode } from 'react';
import { useWindowDimensions } from 'react-native';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';
import { defaultElementariaTexts } from '@/components/lib/elementariaLang';

import {
  Table,
  TableBody,
  TableData,
  TableHead,
  TableHeader,
  TableRow,
} from '../../z/table';
import { Button } from '../button';
import { Checkbox } from '../checkbox';
import { Select } from '../form/Select';
import { HStack } from '../hstack';
import { Icon } from '../icon';
import { Pressable } from '../pressable';
import { ScrollView } from '../scroll-view';
import { Text } from '../text';
import { TEXT_BODY, TEXT_LABEL } from '../typography';
import { VStack } from '../vstack';
import { DataTableCards } from './DataTableCards';

export type DynamicProps = {
  [key: string]: unknown;
};

/**
 * Where a column goes in the card of its row: `media` (an image or avatar)
 * first, `title` and `subtitle` on the left, `aside` (an amount) and
 * `actions` (its menu) on the right, `badge` together below them and `meta`
 * as «name value» lines (from `md` up, a column each, with the name above)
 */
export type DataTableCardRole =
  'media' | 'title' | 'subtitle' | 'aside' | 'badge' | 'meta' | 'actions';

/** The next page of the cards, asked when their list reaches its end */
export type DataTableLoadMore = {
  /** Whether there is a next page to ask for */
  hasMore: boolean;
  /** A page on its way: no other is asked and a spinner closes the list */
  loading?: boolean;
  /** Asks for the next page, which the consumer appends to `data` */
  onLoadMore: () => void;
};

export type Column<T> = {
  name: string;
  dataKey: string;
  visible?: boolean;
  /** Its place in the card of the row; without it, the card leaves it out */
  card?: DataTableCardRole;
  cell?: (value: any, item: T) => ReactNode | string;
  header?: (column: Column<T>) => ReactNode;
  onCell?: (item: T) => DynamicProps;
  onHeader?: () => DynamicProps;
  /**
   * The header becomes a button that emits `onSortChange`; the table does
   * not sort `data` itself
   */
  sortable?: boolean;
  /** The `sortBy` it emits; `dataKey` by default */
  sortKey?: string;
};

/** The order of a sortable column, emitted by `onSortChange` */
export type DataTableSort = {
  sortBy: string;
  sortDirection: 'ASC' | 'DESC';
};

export type DataTableProps<T> = {
  className?: string;
  columns: Column<T>[];
  data: T[];
  stripped?: boolean;
  hoverable?: boolean;
  pagination?: SimplePaginationLinksProps;
  onRow?: (item: T, index: number) => DynamicProps;
  empty?: ReactNode;
  /**
   * Cards instead of the table: `mobile` below the `md` breakpoint (768) and
   * `always` on every screen. With `renderCard` and no `cards`, `mobile`.
   */
  cards?: 'mobile' | 'always';
  /** Draws each card instead of the one built from the `card` of the columns */
  renderCard?: (item: T, index: number) => ReactNode;
  /**
   * With cards, the next page loads when their list reaches its end instead
   * of the pagination links; the table keeps `pagination`
   */
  loadMore?: DataTableLoadMore;
  /**
   * Empty space after the last row or card, inside the scroll, so the end of
   * the list can scroll out from under a floating bar without moving the list
   * or its pagination
   */
  bottomSpace?: number;
  /** The `sortKey` (or `dataKey`) of the sorted column */
  sortBy?: string;
  /** Direction of `sortBy`; `ASC` when omitted */
  sortDirection?: 'ASC' | 'DESC';
  /**
   * Called when the header of a `sortable` column is pressed: a new column
   * starts `ASC` and the sorted one toggles `ASC` ↔ `DESC`. The consumer
   * loads the sorted rows and updates `sortBy`/`sortDirection`.
   */
  onSortChange?: (sort: DataTableSort) => void;
} & (
  | { rowKey?: string | ((item: T) => RowKey); rowSelection?: undefined }
  | { rowKey: string | ((item: T) => RowKey); rowSelection: RowSelection<T> }
);

export type RowKey = string | number;

export type SelectionChange<T> = {
  selectedRowKeys: RowKey[];
  selectedRows: T[];
};

export type RowSelection<T> = {
  selectedRowKeys: readonly RowKey[];
  onChange: (selection: SelectionChange<T>) => void;
  disabled?: boolean;
};

export type SelectionState<T> = {
  selectedKeys: Set<RowKey>;
  allSelected: boolean;
  partiallySelected: boolean;
  disabled: boolean;
  onToggleAll: (checked: boolean) => void;
  onToggleRow: (item: T, index: number, checked: boolean) => void;
};

type TableHeadingProps<T> = {
  onHeader?: () => DynamicProps;
  columns: Column<T>[];
  selection?: SelectionState<T>;
  empty: boolean;
  sortBy?: string;
  sortDirection?: 'ASC' | 'DESC';
  onSortChange?: (sort: DataTableSort) => void;
};

type TableRowsProps<T> = {
  columns: Column<T>[];
  data: T[];
  rowKey?: string | ((item: T) => RowKey);
  stripped?: boolean;
  hoverable?: boolean;
  onRow?: (item: T, index: number) => DynamicProps;
  selection?: SelectionState<T>;
};

type TableContentProps<T> = TableRowsProps<T>;

export interface PaginationChange {
  page: number;
  perPage: number;
  sortBy?: string;
  sortDirection?: 'ASC' | 'DESC';
}

export type SimplePaginationLinksProps = {
  /** Rows of the current page */
  count: number;
  currentPage: number;
  perPage: number;
  /**
   * Rows of every page (the server's total). The range reads
   * `1–25 of 1,234` and «Next» stops at the last page; without it, «Next»
   * stays enabled while a page comes full (`count >= perPage`)
   */
  total?: number;
  /**
   * Page sizes of the select on the left, which emits `onPaginationChange`
   * with the chosen `perPage` and the first page; without them there is no
   * select. `perPage` is added when it is not one of them
   */
  perPageOptions?: readonly number[];
  /** Text after that select, such as `Items per page`; without it, none is drawn */
  perPageLabel?: string;
  /** Placeholder and accessible name of that select; `rowsPerPage` by default */
  perPagePlaceholder?: string;
  onPaginationChange: (pagination: PaginationChange) => void;
};

/** The `md` breakpoint: below it, `cards="mobile"` draws cards */
const CARDS_BREAKPOINT = 768;

// The table primitive sets `text-[16px] leading-[22px] px-6 py-[14px]` and a
// weight of its own on every cell: take the type scale and a denser padding.
// The body cells also reset the weight, which nested texts inherit.
const HEAD_CLASSES = `${TEXT_LABEL} bg-background-0 px-4 py-2`;

const DATA_CLASSES = `${TEXT_BODY} font-normal px-4 py-2`;

// The pressable of a sortable header does not inherit the cell's text styles
const SORT_LABEL_CLASSES = `${TEXT_LABEL} font-bold text-foreground/80`;

const SORT_ICONS = {
  ascending: ArrowUp,
  descending: ArrowDown,
  none: ArrowUpDown,
} as const;

const TableHeading = <T extends object>(props: TableHeadingProps<T>) => {
  const { columns, selection, empty, sortBy, sortDirection, onSortChange } =
    props;

  const {
    selectAllRows,
    sortedAscending = defaultElementariaTexts.sortedAscending,
    sortedDescending = defaultElementariaTexts.sortedDescending,
    notSorted = defaultElementariaTexts.notSorted,
  } = useElementariaLang();

  const cells = [];
  const className = cn(HEAD_CLASSES, !isWeb ? 'w-32 z-10' : 'z-10');

  if (selection) {
    const { allSelected, partiallySelected, disabled, onToggleAll } = selection;

    cells.push(
      <TableHead
        key="table-selection"
        className={`${HEAD_CLASSES} w-12`}
        {...(isWeb ? {} : { useRNView: true })}
      >
        <Checkbox
          aria-label={selectAllRows}
          accessibilityLabel={selectAllRows}
          isChecked={allSelected}
          isIndeterminate={partiallySelected}
          isDisabled={empty || disabled}
          onChange={onToggleAll}
        />
      </TableHead>,
    );
  }

  for (const column of columns) {
    const { name, header, dataKey, onHeader, sortable } = column;
    const headerProps = !!onHeader ? onHeader() : {};

    if (sortable) {
      const key = column.sortKey ?? dataKey;
      const direction = key === sortBy ? (sortDirection ?? 'ASC') : undefined;

      let ariaSort: keyof typeof SORT_ICONS = 'none';
      let state = notSorted;

      if (direction === 'ASC') {
        ariaSort = 'ascending';
        state = sortedAscending;
      } else if (direction === 'DESC') {
        ariaSort = 'descending';
        state = sortedDescending;
      }

      const content = header?.(column) ?? name;

      const onPress = () => {
        onSortChange?.({
          sortBy: key,
          sortDirection: direction === 'ASC' ? 'DESC' : 'ASC',
        });
      };

      cells.push(
        <TableHead
          key={dataKey}
          {...headerProps}
          className={cn(
            className,
            headerProps?.className as string | undefined,
          )}
          {...(isWeb ? { 'aria-sort': ariaSort } : { useRNView: true })}
        >
          <Pressable
            onPress={onPress}
            accessibilityRole="button"
            {...(isWeb ? {} : { accessibilityLabel: `${name}, ${state}` })}
            className="flex-row items-center gap-1 self-start"
          >
            {typeof content === 'string' || typeof content === 'number' ? (
              <Text className={SORT_LABEL_CLASSES}>{content}</Text>
            ) : (
              content
            )}
            <Icon
              as={SORT_ICONS[ariaSort]}
              size="xs"
              className={
                direction ? 'text-foreground/80' : 'text-typography-400'
              }
            />
          </Pressable>
        </TableHead>,
      );

      continue;
    }

    cells.push(
      <TableHead
        key={dataKey}
        {...headerProps}
        className={cn(className, headerProps?.className as string | undefined)}
        {...(isWeb ? {} : { useRNView: !!header })}
      >
        {header?.(column) ?? name}
      </TableHead>,
    );
  }

  return (
    <TableHeader className="sticky top-0 z-10">
      <TableRow className="bg-transparent">{cells}</TableRow>
    </TableHeader>
  );
};

const getRowKey = <T extends object>(
  item: T,
  index: number,
  rowKey?: string | ((item: T) => RowKey),
): RowKey => {
  if (!rowKey) {
    return index;
  }

  let key: unknown;

  if (typeof rowKey === 'function') {
    key = rowKey(item);
  } else if (rowKey in item) {
    key = Reflect.get(item, rowKey);
  }

  if (typeof key !== 'string' && typeof key !== 'number') {
    throw new TypeError(
      'DataTable: rowKey debe producir una clave string o number.',
    );
  }

  return key;
};

const stopSelectionPropagation = (event: { stopPropagation: () => void }) => {
  event.stopPropagation();
};

const TableRows = <T extends object & { [key: string]: any }>(
  props: TableRowsProps<T>,
) => {
  const { selectRow } = useElementariaLang();

  const {
    columns,
    data,
    rowKey,
    stripped,
    hoverable = true,
    onRow,
    selection,
  } = props;

  const cellClassName = cn(DATA_CLASSES, !isWeb && 'w-32');

  const renderRow = (item: T, index: number) => {
    const cells = [];
    const key = getRowKey(item, index, rowKey);

    if (selection) {
      const { selectedKeys, disabled, onToggleRow } = selection;

      cells.push(
        <TableData
          key="table-selection"
          className={`${DATA_CLASSES} w-12`}
          {...(isWeb
            ? { onClick: stopSelectionPropagation }
            : { useRNView: true, onTouchEnd: stopSelectionPropagation })}
        >
          <Checkbox
            aria-label={selectRow(index + 1)}
            accessibilityLabel={selectRow(index + 1)}
            isChecked={selectedKeys.has(key)}
            isDisabled={disabled}
            onChange={(checked) => onToggleRow(item, index, checked)}
          />
        </TableData>,
      );
    }

    for (const column of columns) {
      const { cell, onCell } = column;

      const cellProps = !!onCell ? onCell(item) : {};

      cells.push(
        <TableData
          key={column.dataKey}
          {...cellProps}
          className={cn(
            cellClassName,
            cellProps?.className as string | undefined,
          )}
        >
          {cell ? cell(item[column.dataKey], item) : item[column.dataKey]}
        </TableData>,
      );
    }

    let className =
      index % 2 === 0 && stripped ? 'border-b-0 bg-muted' : 'bg-transparent';

    if (hoverable) {
      className = `${className} hover:bg-muted`;
    }

    const rowProps = !!onRow ? onRow(item, index) : undefined;

    if (rowProps?.onPress || rowProps?.onClick) {
      className = `${className} cursor-pointer`;
    }

    return (
      <Fragment key={key}>
        <TableRow
          {...rowProps}
          className={cn(
            className,
            'border rounded-sm',
            rowProps?.className as string | undefined,
          )}
        >
          {cells}
        </TableRow>
        <TableRow className="h-2 border-none bg-transparent"></TableRow>
      </Fragment>
    );
  };

  return <>{data.map(renderRow)}</>;
};

const TableContent = <T extends object>(props: TableContentProps<T>) => {
  const { columns, data, ...rest } = props;

  return (
    <TableBody>
      <TableRows
        columns={columns}
        data={data}
        onRow={props.onRow}
        {...rest}
      />
    </TableBody>
  );
};

const PageSizeSelect = (
  props: Pick<
    SimplePaginationLinksProps,
    | 'perPage'
    | 'perPageOptions'
    | 'perPageLabel'
    | 'perPagePlaceholder'
    | 'onPaginationChange'
  >,
) => {
  const { rowsPerPage = defaultElementariaTexts.rowsPerPage } =
    useElementariaLang();

  const {
    perPage,
    perPageOptions = [],
    perPageLabel,
    perPagePlaceholder = rowsPerPage,
    onPaginationChange,
  } = props;

  const sizes = [...new Set([...perPageOptions, perPage])].sort(
    (a, b) => a - b,
  );

  const change = (value: string) => {
    const size = Number(value);

    if (size !== perPage) {
      onPaginationChange({ page: 1, perPage: size });
    }
  };

  return (
    <HStack className="items-center gap-2">
      <Select
        placeholder={perPagePlaceholder}
        containerClassName="w-24 grow-0"
        value={String(perPage)}
        options={sizes.map((size) => ({
          value: String(size),
          label: String(size),
        }))}
        onChange={change}
      />

      {!!perPageLabel && <Text>{perPageLabel}</Text>}
    </HStack>
  );
};

const SimplePaginationLinks = (props: SimplePaginationLinksProps) => {
  const {
    perPage,
    currentPage,
    count,
    total,
    perPageOptions,
    perPageLabel,
    perPagePlaceholder,
    onPaginationChange,
  } = props;

  const { previousPage, nextPage, pageRange, locale } = useElementariaLang();

  const hasTotal = typeof total === 'number';

  const hasNextPage = hasTotal
    ? currentPage * perPage < total
    : count > 0 && count >= perPage;

  const prev = () => {
    if (currentPage > 1) {
      onPaginationChange({ page: currentPage - 1, perPage });
    }
  };

  const next = () => {
    if (hasNextPage) {
      onPaginationChange({ page: currentPage + 1, perPage });
    }
  };

  const showSizes = !!perPageOptions?.length;

  const past = (currentPage - 1) * perPage;

  let label: string;

  if (hasTotal) {
    const format = new Intl.NumberFormat(locale).format;
    const from = count > 0 ? past + 1 : past;

    label = pageRange(
      `${format(from)}–${format(past + count)}`,
      total,
      format(total),
    );
  } else {
    label = pageRange(`${past + 1}-${past + count}`, currentPage * perPage);
  }

  return (
    <HStack
      className={cn(
        'items-center',
        showSizes ? 'flex-wrap justify-between gap-2 pt-2' : 'justify-end',
      )}
    >
      {showSizes && (
        <PageSizeSelect
          perPage={perPage}
          perPageOptions={perPageOptions}
          perPageLabel={perPageLabel}
          perPagePlaceholder={perPagePlaceholder}
          onPaginationChange={onPaginationChange}
        />
      )}

      <HStack className="items-center">
        <Button
          size="md"
          variant="ghost"
          className="p-3"
          disabled={currentPage === 1}
          accessibilityLabel={previousPage}
          onPress={prev}
        >
          <ChevronLeft />
        </Button>
        <VStack className="px-3 justify-center">
          <Text>{label}</Text>
        </VStack>
        <Button
          size="md"
          variant="ghost"
          className="p-3"
          disabled={!hasNextPage}
          accessibilityLabel={nextPage}
          onPress={next}
        >
          <ChevronRight />
        </Button>
      </HStack>
    </HStack>
  );
};

const DataTable = <T extends object>(props: DataTableProps<T>) => {
  const {
    className,
    columns,
    data,
    pagination,
    empty,
    rowSelection,
    rowKey,
    cards,
    renderCard,
    loadMore,
    bottomSpace,
    sortBy,
    sortDirection,
    onSortChange,
    ...rest
  } = props;

  const { width } = useWindowDimensions();

  const cardsMode = cards ?? (renderCard ? 'mobile' : undefined);

  const showCards =
    cardsMode === 'always' ||
    (cardsMode === 'mobile' && width < CARDS_BREAKPOINT);

  const { currentPage = 1 } = pagination || {};

  const isEmpty = currentPage === 1 && data?.length === 0;

  const visibleColumns = columns.filter((col) => col.visible !== false);

  let selection: SelectionState<T> | undefined;

  if (rowSelection) {
    if (!rowKey) {
      throw new TypeError('DataTable: rowSelection requiere rowKey.');
    }

    const { selectedRowKeys, onChange, disabled = false } = rowSelection;

    const selectedKeys = new Set(selectedRowKeys);
    const keys = data.map((item, index) => getRowKey(item, index, rowKey));
    const selectedCount = keys.filter((key) => selectedKeys.has(key)).length;

    const onToggleAll = (checked: boolean) => {
      if (disabled) {
        return;
      }

      onChange({
        selectedRowKeys: checked ? [...new Set(keys)] : [],
        selectedRows: checked ? [...data] : [],
      });
    };

    const onToggleRow = (item: T, index: number, checked: boolean) => {
      if (disabled) {
        return;
      }

      const nextKeys = new Set(selectedKeys);
      const key = getRowKey(item, index, rowKey);

      if (checked) {
        nextKeys.add(key);
      } else {
        nextKeys.delete(key);
      }

      onChange({
        selectedRowKeys: [...nextKeys],
        selectedRows: data.filter((_row, rowIndex) =>
          nextKeys.has(keys[rowIndex]),
        ),
      });
    };

    selection = {
      selectedKeys,
      allSelected: data.length > 0 && selectedCount === data.length,
      partiallySelected: selectedCount > 0 && selectedCount < data.length,
      disabled,
      onToggleAll,
      onToggleRow,
    };
  }

  return (
    <>
      {showCards && (
        <DataTableCards
          columns={visibleColumns}
          data={data}
          keyOf={(item, index) => getRowKey(item, index, rowKey)}
          onRow={rest.onRow}
          selection={selection}
          renderCard={renderCard}
          empty={isEmpty ? empty : null}
          loadMore={loadMore}
          bottomSpace={bottomSpace}
          wide={width >= CARDS_BREAKPOINT}
        />
      )}
      {!showCards && (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: bottomSpace,
          }}
          className="flex-grow flex-1 overflow-x-auto"
        >
          <VStack className="flex-1">
            <Table className={cn('w-full', className)}>
              <TableHeading
                columns={visibleColumns}
                selection={selection}
                empty={data.length === 0}
                sortBy={sortBy}
                sortDirection={sortDirection}
                onSortChange={onSortChange}
              />
              <TableContent
                columns={visibleColumns}
                data={data}
                rowKey={rowKey}
                selection={selection}
                {...rest}
              />
            </Table>
            {isEmpty && empty}
          </VStack>
        </ScrollView>
      )}

      {!!pagination && !isEmpty && !(showCards && loadMore) && (
        <SimplePaginationLinks {...pagination} />
      )}
    </>
  );
};

export { DataTable };
