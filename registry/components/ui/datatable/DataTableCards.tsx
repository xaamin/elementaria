import { Fragment, type ReactNode } from 'react';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { Box } from '../box';
import { Checkbox } from '../checkbox';
import { FlatList } from '../flat-list';
import { HStack } from '../hstack';
import { Pressable } from '../pressable';
import { Spinner } from '../spinner';
import { Text } from '../text';
import { TEXT_BODY, TEXT_CAPTION, TEXT_LABEL } from '../typography';
import { VStack } from '../vstack';
import type {
  Column,
  DataTableCardRole,
  DataTableLoadMore,
  DynamicProps,
  RowKey,
  SelectionState,
} from './DataTable';

export type DataTableCardsProps<T> = {
  columns: Column<T>[];
  data: T[];
  keyOf: (item: T, index: number) => RowKey;
  onRow?: (item: T, index: number) => DynamicProps;
  selection?: SelectionState<T>;
  renderCard?: (item: T, index: number) => ReactNode;
  empty?: ReactNode;
  loadMore?: DataTableLoadMore;
  /** Empty space after the last card, inside the scroll */
  bottomSpace?: number;
  /**
   * A window from `md` up: each card is one row, with the columns side by
   * side (media, title, metas with their name, aside and actions)
   */
  wide?: boolean;
};

/** The value of a column for an item, as the table cell shows it */
const valueOf = <T extends { [key: string]: any }>(
  column: Column<T>,
  item: T,
): ReactNode => {
  const raw = item[column.dataKey];

  if (column.cell) {
    return column.cell(raw, item);
  }

  return raw as ReactNode;
};

/** Plain strings and numbers need a `Text` on native */
const asNode = (
  value: ReactNode,
  className: string,
  numberOfLines?: number,
): ReactNode => {
  if (typeof value === 'string' || typeof value === 'number') {
    return (
      <Text
        className={className}
        numberOfLines={numberOfLines}
      >
        {value}
      </Text>
    );
  }

  return value;
};

/**
 * The rows of a DataTable as cards, for narrow screens: each column takes the
 * place its `card` role says (title, subtitle, aside, badge, meta or actions)
 * and keeps its own cell; columns without a role are left out. With
 * `renderCard`, every card is drawn by the consumer instead. A virtualized
 * list: with `loadMore`, reaching its end asks for the next page.
 */
const DataTableCards = <T extends object & { [key: string]: any }>({
  columns,
  data,
  keyOf,
  onRow,
  selection,
  renderCard,
  empty,
  loadMore,
  bottomSpace,
  wide = false,
}: DataTableCardsProps<T>) => {
  const { selectRow } = useElementariaLang();

  const withRole = (role: DataTableCardRole) =>
    columns.filter((column) => column.card === role);

  const medias = withRole('media');
  const titles = withRole('title');
  const subtitles = withRole('subtitle');
  const asides = withRole('aside');
  const badges = withRole('badge');
  const metas = withRole('meta');
  const actions = withRole('actions');

  const renderDefault = (item: T, index: number) => {
    const key = keyOf(item, index);

    return (
      <VStack className="gap-3">
        <HStack className="items-start gap-3">
          {!!selection && (
            <Checkbox
              aria-label={selectRow(index + 1)}
              accessibilityLabel={selectRow(index + 1)}
              isChecked={selection.selectedKeys.has(key)}
              isDisabled={selection.disabled}
              onChange={(checked) =>
                selection.onToggleRow(item, index, checked)
              }
            />
          )}
          {medias.map((column) => (
            <Fragment key={column.dataKey}>{valueOf(column, item)}</Fragment>
          ))}
          <VStack className="min-w-0 flex-1 gap-1">
            {titles.map((column) => (
              <Fragment key={column.dataKey}>
                {asNode(
                  valueOf(column, item),
                  `${TEXT_BODY} font-semibold text-typography-900`,
                )}
              </Fragment>
            ))}
            {subtitles.map((column) => (
              <Fragment key={column.dataKey}>
                {asNode(
                  valueOf(column, item),
                  `${TEXT_CAPTION} text-typography-600`,
                )}
              </Fragment>
            ))}
          </VStack>
          {asides.map((column) => (
            <Fragment key={column.dataKey}>
              {asNode(
                valueOf(column, item),
                `${TEXT_BODY} font-semibold text-right text-typography-900`,
              )}
            </Fragment>
          ))}
          {actions.map((column) => (
            <Fragment key={column.dataKey}>{valueOf(column, item)}</Fragment>
          ))}
        </HStack>
        {badges.length > 0 && (
          <HStack className="flex-wrap items-center gap-2">
            {badges.map((column) => (
              <Fragment key={column.dataKey}>
                {asNode(valueOf(column, item), TEXT_CAPTION)}
              </Fragment>
            ))}
          </HStack>
        )}
        {metas.length > 0 && (
          <VStack className="gap-1">
            {metas.map((column) => (
              <HStack
                key={column.dataKey}
                className="items-center justify-between gap-3"
              >
                <Text className={`${TEXT_LABEL} text-typography-500`}>
                  {column.name}
                </Text>
                {asNode(
                  valueOf(column, item),
                  `${TEXT_BODY} text-right text-typography-900`,
                )}
              </HStack>
            ))}
          </VStack>
        )}
      </VStack>
    );
  };

  // From `md` up a card is a row: the title block takes the free width and
  // each meta is a column with its name above the value
  const renderWide = (item: T, index: number) => {
    const key = keyOf(item, index);

    return (
      <HStack className="items-center gap-4 lg:gap-6">
        {!!selection && (
          <Checkbox
            aria-label={selectRow(index + 1)}
            accessibilityLabel={selectRow(index + 1)}
            isChecked={selection.selectedKeys.has(key)}
            isDisabled={selection.disabled}
            onChange={(checked) => selection.onToggleRow(item, index, checked)}
          />
        )}
        {medias.map((column) => (
          <Fragment key={column.dataKey}>{valueOf(column, item)}</Fragment>
        ))}
        <VStack className="min-w-0 flex-1 gap-1">
          {titles.map((column) => (
            <Fragment key={column.dataKey}>
              {asNode(
                valueOf(column, item),
                'text-lg font-semibold text-typography-900',
              )}
            </Fragment>
          ))}
          {subtitles.map((column) => (
            <Fragment key={column.dataKey}>
              {asNode(
                valueOf(column, item),
                `${TEXT_BODY} text-typography-600`,
              )}
            </Fragment>
          ))}
          {badges.length > 0 && (
            <HStack className="mt-1 flex-wrap items-center gap-2">
              {badges.map((column) => (
                <Fragment key={column.dataKey}>
                  {asNode(valueOf(column, item), TEXT_CAPTION)}
                </Fragment>
              ))}
            </HStack>
          )}
        </VStack>
        {metas.map((column) => (
          <VStack
            key={column.dataKey}
            className="w-32 min-w-0 shrink gap-1 lg:w-44"
          >
            <Text
              className={`${TEXT_CAPTION} text-typography-500`}
              numberOfLines={1}
            >
              {column.name}
            </Text>
            {asNode(
              valueOf(column, item),
              'text-base font-medium text-typography-900',
              1,
            )}
          </VStack>
        ))}
        {asides.map((column) => (
          <Box
            key={column.dataKey}
            className="min-w-24 items-end"
          >
            {asNode(
              valueOf(column, item),
              'text-xl font-semibold text-right text-typography-900',
            )}
          </Box>
        ))}
        {actions.map((column) => (
          <Fragment key={column.dataKey}>{valueOf(column, item)}</Fragment>
        ))}
      </HStack>
    );
  };

  const renderItem = (item: T, index: number) => {
    if (renderCard) {
      return renderCard(item, index);
    }

    const rowProps = onRow?.(item, index);
    const pressable = !!(rowProps?.onPress || rowProps?.onClick);

    const className = cn(
      'rounded-lg border border-outline-200 bg-background-0 p-3',
      { 'px-6 py-5': wide, 'web:cursor-pointer': pressable },
      rowProps?.className as string | undefined,
    );

    const content = wide ? renderWide(item, index) : renderDefault(item, index);

    if (pressable) {
      return (
        <Pressable
          {...rowProps}
          className={className}
        >
          {content}
        </Pressable>
      );
    }

    return <VStack className={className}>{content}</VStack>;
  };

  const nextPage = () => {
    if (loadMore?.hasMore && !loadMore.loading) {
      loadMore.onLoadMore();
    }
  };

  return (
    <FlatList
      accessibilityRole="list"
      testID="data-table-cards"
      data={data}
      keyExtractor={(item, index) => String(keyOf(item, index))}
      renderItem={({ item, index }) => renderItem(item, index)}
      ItemSeparatorComponent={() => <VStack className="h-2" />}
      ListEmptyComponent={() => <>{empty}</>}
      ListFooterComponent={
        loadMore?.loading ? <Spinner className="py-4" /> : undefined
      }
      onEndReached={loadMore ? nextPage : undefined}
      onEndReachedThreshold={0.5}
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
      contentContainerStyle={
        bottomSpace ? { paddingBottom: bottomSpace } : undefined
      }
    />
  );
};

export { DataTableCards };
