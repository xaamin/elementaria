import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import { createRef } from 'react';

import type { AutocompleteSearchResult } from '@/components/ui/autocomplete';
import type { InputRef } from '@/components/ui/form';
import { Input } from '@/components/ui/form/Input';
import { deferred } from '@/testing/deferred';

import { Autocomplete } from './Autocomplete';

type Search = (
  keyword: string,
  page: number,
) => Promise<AutocompleteSearchResult<string>>;

const placeholder = 'Search';

const failure = "We couldn't load the results.";

function searchInput() {
  return screen.getByPlaceholderText(placeholder);
}

async function type(text: string) {
  await fireEvent.changeText(searchInput(), text);
}

/** Dispatches a hardware key and reports whether the component handled it. */
async function pressKey(key: string) {
  let prevented = false;

  await fireEvent(searchInput(), 'keyPress', {
    nativeEvent: { key },
    persist: () => {},
    preventDefault: () => {
      prevented = true;
    },
    isDefaultPrevented: () => prevented,
  });

  return prevented;
}

async function focus() {
  await fireEvent(searchInput(), 'focus', {});
}

async function blur() {
  await fireEvent(searchInput(), 'blur', {});
}

function option(name: string) {
  return screen.getByRole('button', { name });
}

// The test renderer never lays out the VirtualizedList, so scrolling cannot
// reach its end; ArrowDown on the last row requests the next page instead.
test('keyboard pagination appends a page once, stops at hasMore=false and restarts for another query', async () => {
  const second = deferred<AutocompleteSearchResult<string>>();
  const onSearch = jest.fn<Search>(async (keyword, page) => {
    if (page === 2) {
      return second.promise;
    }

    return { data: [`${keyword}-1`], hasMore: true };
  });

  await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  await type('one');

  expect(await screen.findByText('one-1')).toBeOnTheScreen();

  await pressKey('ArrowDown');
  await pressKey('ArrowDown');

  expect(onSearch.mock.calls).toEqual([
    ['one', 1],
    ['one', 2],
  ]);
  expect(screen.getByLabelText('Loading results')).toBeOnTheScreen();

  second.resolve({ data: ['one-2'], hasMore: false });

  expect(await screen.findByText('one-2')).toBeOnTheScreen();
  expect(screen.getByText('one-1')).toBeOnTheScreen();
  expect(screen.queryByLabelText('Loading results')).not.toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(option('one-2')).toBeSelected();
  expect(onSearch).toHaveBeenCalledTimes(2);

  await type('two');

  expect(await screen.findByText('two-1')).toBeOnTheScreen();
  expect(screen.queryByText('one-1')).not.toBeOnTheScreen();
  expect(screen.queryByText('one-2')).not.toBeOnTheScreen();
  expect(onSearch).toHaveBeenLastCalledWith('two', 1);
});

for (const keyword of ['', 'query']) {
  test(`refocusing reuses loaded pages and continues pagination (${keyword ? 'nonempty' : 'empty'} query)`, async () => {
    const onSearch = jest.fn<Search>(async (query, page) => ({
      data: [`${query}-${page}`],
      hasMore: page < 3,
    }));

    await render(
      <Autocomplete
        searchOnEmpty
        defaultValue={keyword}
        onSearch={onSearch}
        onSelect={() => {}}
      />,
    );

    await focus();

    expect(await screen.findByText(`${keyword}-1`)).toBeOnTheScreen();

    await pressKey('ArrowDown');

    expect(await screen.findByText(`${keyword}-2`)).toBeOnTheScreen();

    await blur();

    expect(screen.queryByText(`${keyword}-1`)).not.toBeOnTheScreen();

    await focus();

    expect(screen.getByText(`${keyword}-1`)).toBeOnTheScreen();
    expect(screen.getByText(`${keyword}-2`)).toBeOnTheScreen();
    expect(onSearch.mock.calls).toEqual([
      [keyword, 1],
      [keyword, 2],
    ]);

    await pressKey('ArrowDown');
    await pressKey('ArrowDown');

    expect(await screen.findByText(`${keyword}-3`)).toBeOnTheScreen();
    expect(onSearch).toHaveBeenLastCalledWith(keyword, 3);

    await pressKey('Escape');

    expect(screen.queryByText(`${keyword}-1`)).not.toBeOnTheScreen();

    await focus();

    expect(screen.getByText(`${keyword}-3`)).toBeOnTheScreen();

    await pressKey('ArrowDown');
    await pressKey('ArrowDown');
    await pressKey('ArrowDown');

    expect(option(`${keyword}-3`)).toBeSelected();
    expect(onSearch).toHaveBeenCalledTimes(3);
  });
}

test('refocusing ignores an invalidated pending page and retries it only when requested', async () => {
  const pending = deferred<AutocompleteSearchResult<string>>();
  const onSearch = jest.fn<Search>(async (_query, page) => {
    if (page === 2 && onSearch.mock.calls.length === 2) {
      return pending.promise;
    }

    return { data: [`item-${page}`], hasMore: page === 1 };
  });

  await render(
    <Autocomplete
      defaultValue="query"
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  expect(await screen.findByText('item-1')).toBeOnTheScreen();

  await pressKey('ArrowDown');
  await blur();
  await focus();

  pending.resolve({ data: ['stale'], hasMore: false });

  await waitFor(() =>
    expect(screen.queryByLabelText('Loading results')).not.toBeOnTheScreen(),
  );

  expect(screen.queryByText('stale')).not.toBeOnTheScreen();
  expect(screen.getByText('item-1')).toBeOnTheScreen();
  expect(onSearch.mock.calls.map(([, page]) => page)).toEqual([1, 2]);

  await pressKey('ArrowDown');

  expect(await screen.findByText('item-2')).toBeOnTheScreen();
  expect(onSearch.mock.calls.map(([, page]) => page)).toEqual([1, 2, 2]);
});

test('legacy array results are not paginated and empty pages show the empty state', async () => {
  const onSearch = jest.fn<Search>(async () => ['first']);

  const { rerender } = await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  await type('array');

  expect(await screen.findByText('first')).toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(option('first')).toBeSelected();
  expect(onSearch).toHaveBeenCalledTimes(1);

  const emptySearch = jest.fn<Search>(async () => ({
    data: [],
    hasMore: true,
  }));

  await rerender(
    <Autocomplete
      onSearch={emptySearch}
      onSelect={() => {}}
    />,
  );

  await type('empty');

  expect(await screen.findByText('No results')).toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(emptySearch).toHaveBeenCalledTimes(1);
});

test('empty searches are opt-in and support initial results, clearing and reopening', async () => {
  const onSelect = jest.fn();
  const onSearch = jest.fn<Search>(async (keyword, page) => [
    `${keyword || 'initial'}-${page}`,
  ]);

  const { rerender } = await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={onSelect}
    />,
  );

  await focus();

  expect(onSearch).not.toHaveBeenCalled();
  expect(screen.queryByText('No results')).not.toBeOnTheScreen();

  await blur();
  await rerender(
    <Autocomplete
      searchOnEmpty
      onSearch={onSearch}
      onSelect={onSelect}
    />,
  );

  expect(onSearch).not.toHaveBeenCalled();
  expect(screen.queryByText('No results')).not.toBeOnTheScreen();

  await focus();

  expect(await screen.findByText('initial-1')).toBeOnTheScreen();
  expect(onSearch.mock.calls).toEqual([['', 1]]);

  await type('query');

  expect(await screen.findByText('query-1')).toBeOnTheScreen();

  await type('');

  expect(await screen.findByText('initial-1')).toBeOnTheScreen();
  expect(onSearch).toHaveBeenLastCalledWith('', 1);

  await pressKey('ArrowDown');
  await pressKey('Enter');

  expect(onSelect).toHaveBeenCalledWith('initial-1');
  expect(screen.queryByText('initial-1')).not.toBeOnTheScreen();

  await focus();

  expect(screen.getByText('initial-1')).toBeOnTheScreen();

  await pressKey('Escape');

  expect(screen.queryByText('initial-1')).not.toBeOnTheScreen();
});

test('ignores stale searches and stale appended pages after typing or clearing', async () => {
  const old = deferred<AutocompleteSearchResult<string>>();
  const page = deferred<AutocompleteSearchResult<string>>();
  const onSearch = jest.fn<Search>(async (keyword, number) => {
    if (keyword === 'old') {
      return old.promise;
    }

    if (number === 2) {
      return page.promise;
    }

    return { data: ['new'], hasMore: true };
  });

  await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  await type('old');
  await type('new');

  expect(await screen.findByText('new')).toBeOnTheScreen();

  old.resolve(['old']);

  await waitFor(() => expect(screen.queryByText('old')).not.toBeOnTheScreen());

  expect(screen.getByText('new')).toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(onSearch).toHaveBeenLastCalledWith('new', 2);

  await type('');

  page.resolve({ data: ['stale-page'], hasMore: false });

  await waitFor(() => expect(screen.queryByText('new')).not.toBeOnTheScreen());

  expect(screen.queryByText('stale-page')).not.toBeOnTheScreen();
  expect(searchInput()).toHaveDisplayValue('');
});

test('arrows highlight options, Enter selects and Escape dismisses', async () => {
  const onSelect = jest.fn();
  const onShowResults = jest.fn();

  await render(
    <Autocomplete
      onSearch={async () => ['a', 'b', 'c']}
      onSelect={onSelect}
      onShowResults={onShowResults}
    />,
  );

  await type('search');

  expect(await screen.findByText('c')).toBeOnTheScreen();
  expect(onShowResults).toHaveBeenLastCalledWith(true);
  expect(await pressKey('ArrowDown')).toBe(true);
  expect(option('a')).toBeSelected();

  await pressKey('ArrowDown');
  await pressKey('ArrowUp');
  await pressKey('ArrowUp');

  expect(option('a')).toBeSelected();
  expect(option('b')).not.toBeSelected();

  await pressKey('ArrowDown');

  expect(await pressKey('Enter')).toBe(true);
  expect(onSelect).toHaveBeenCalledTimes(1);
  expect(onSelect).toHaveBeenCalledWith('b');
  expect(screen.queryByText('a')).not.toBeOnTheScreen();
  expect(screen.getByDisplayValue('search')).toBeOnTheScreen();
  expect(onShowResults).toHaveBeenLastCalledWith(false);

  await focus();
  await pressKey('ArrowUp');

  expect(option('c')).toBeSelected();
  expect(await pressKey('Escape')).toBe(true);
  expect(screen.queryByText('c')).not.toBeOnTheScreen();
  expect(await pressKey('Enter')).toBe(false);
  expect(onSelect).toHaveBeenCalledTimes(1);
});

test('keyboard navigation loads the next page without losing the active row', async () => {
  await render(
    <Autocomplete
      onSearch={async (_query, page) => ({
        data: page === 1 ? ['a', 'b'] : ['c', 'd'],
        hasMore: page === 1,
      })}
      onSelect={() => {}}
    />,
  );

  await type('search');

  expect(await screen.findByText('b')).toBeOnTheScreen();

  await pressKey('ArrowDown');
  await pressKey('ArrowDown');

  expect(await screen.findByText('d')).toBeOnTheScreen();
  expect(option('b')).toBeSelected();

  await pressKey('ArrowDown');

  expect(option('c')).toBeSelected();
});

test('pressing an option closes results and prevents pending pages from reopening them', async () => {
  const pending = deferred<AutocompleteSearchResult<string>>();
  const onSelect = jest.fn();
  const onSearch = jest.fn<Search>(async (_query, page) => {
    if (page === 2) {
      return pending.promise;
    }

    return { data: ['first'], hasMore: true };
  });

  await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={onSelect}
    />,
  );

  await type('search');

  expect(await screen.findByText('first')).toBeOnTheScreen();

  await pressKey('ArrowDown');
  await userEvent.press(option('first'));

  pending.resolve({ data: ['second'], hasMore: false });

  await waitFor(() =>
    expect(screen.queryByText('first')).not.toBeOnTheScreen(),
  );

  expect(screen.queryByText('second')).not.toBeOnTheScreen();
  expect(onSelect).toHaveBeenCalledWith('first');

  await type('search');

  expect(screen.getByText('first')).toBeOnTheScreen();
  expect(screen.queryByText('second')).not.toBeOnTheScreen();
  expect(onSearch.mock.calls.map(([, page]) => page)).toEqual([1, 2]);
});

test('failed pages retain results, display an error and retry the same page', async () => {
  let fail = true;
  const onSearch = jest.fn<Search>(async (_query, page) => {
    if (page === 2 && fail) {
      throw new Error('offline');
    }

    return { data: [`item-${page}`], hasMore: page === 1 };
  });

  await render(
    <Autocomplete
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  await type('search');

  expect(await screen.findByText('item-1')).toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(await screen.findByRole('alert', { name: failure })).toBeOnTheScreen();
  expect(screen.getByText('item-1')).toBeOnTheScreen();

  await pressKey('ArrowDown');

  expect(onSearch.mock.calls.map(([, page]) => page)).toEqual([1, 2]);

  fail = false;

  await userEvent.press(screen.getByRole('button', { name: 'Retry' }));

  expect(await screen.findByText('item-2')).toBeOnTheScreen();
  expect(screen.getByText('item-1')).toBeOnTheScreen();
  expect(screen.queryByRole('alert')).not.toBeOnTheScreen();
  expect(onSearch.mock.calls.map(([, page]) => page)).toEqual([1, 2, 2]);
});

test('initial failures can retry and pending requests are ignored after unmount', async () => {
  const pending = deferred<AutocompleteSearchResult<string>>();
  const onSearch = jest.fn<Search>(async () => {
    if (onSearch.mock.calls.length === 1) {
      throw new Error('offline');
    }

    return pending.promise;
  });

  const { unmount } = await render(
    <Autocomplete
      defaultValue="initial"
      onSearch={onSearch}
      onSelect={() => {}}
    />,
  );

  expect(await screen.findByRole('alert', { name: failure })).toBeOnTheScreen();

  await userEvent.press(screen.getByRole('button', { name: 'Retry' }));

  expect(onSearch.mock.calls).toEqual([
    ['initial', 1],
    ['initial', 1],
  ]);

  await unmount();

  pending.resolve(['ignored']);

  await pending.promise;

  expect(onSearch).toHaveBeenCalledTimes(2);
});

test('a controlled custom input searches the value owned by its parent', async () => {
  const onChangeText = jest.fn();
  const onSearch = jest.fn<Search>(async (keyword) => [`result ${keyword}`]);
  const ref = createRef<InputRef>();

  const { rerender } = await render(
    <Autocomplete
      ref={ref}
      value="initial"
      onSearch={onSearch}
      onSelect={() => {}}
      onChangeText={onChangeText}
      renderTextInput={(props) => <Input {...props} />}
    />,
  );

  expect(searchInput()).toHaveDisplayValue('initial');
  expect(await screen.findByText('result initial')).toBeOnTheScreen();
  expect(ref.current).not.toBeNull();

  await type('next');

  expect(onChangeText).toHaveBeenCalledWith('next');
  expect(screen.getByDisplayValue('initial')).toBeOnTheScreen();

  await rerender(
    <Autocomplete
      ref={ref}
      value="next"
      onSearch={onSearch}
      onSelect={() => {}}
      onChangeText={onChangeText}
      renderTextInput={(props) => <Input {...props} />}
    />,
  );

  expect(await screen.findByText('result next')).toBeOnTheScreen();
  expect(screen.getByDisplayValue('next')).toBeOnTheScreen();
  expect(onSearch.mock.calls).toEqual([
    ['initial', 1],
    ['next', 1],
  ]);
});

test('hidden results ignore selection keys and callers can prevent navigation', async () => {
  const onSelect = jest.fn();
  const onSearch = jest.fn<Search>(async () => ['first']);

  const { rerender } = await render(
    <Autocomplete
      defaultValue="search"
      hideResults
      onSearch={onSearch}
      onSelect={onSelect}
    />,
  );

  await waitFor(() => expect(onSearch).toHaveBeenCalled());

  expect(screen.queryByText('first')).not.toBeOnTheScreen();
  expect(await pressKey('ArrowDown')).toBe(false);
  expect(await pressKey('Enter')).toBe(false);
  expect(onSelect).not.toHaveBeenCalled();

  await rerender(
    <Autocomplete
      defaultValue="search"
      onSearch={onSearch}
      onSelect={onSelect}
      onKeyPress={(event) => event.preventDefault()}
    />,
  );

  expect(await screen.findByText('first')).toBeOnTheScreen();

  await pressKey('ArrowDown');
  await pressKey('Enter');

  expect(option('first')).not.toBeSelected();
  expect(onSelect).not.toHaveBeenCalled();
});

test('blurring the input closes the results and notifies the caller', async () => {
  const onBlur = jest.fn();

  await render(
    <Autocomplete
      searchOnEmpty
      onSearch={async () => ['first']}
      onSelect={() => {}}
      onBlur={onBlur}
    />,
  );

  await focus();

  expect(await screen.findByText('first')).toBeOnTheScreen();

  await blur();

  expect(screen.queryByText('first')).not.toBeOnTheScreen();
  expect(onBlur).toHaveBeenCalledTimes(1);
});
