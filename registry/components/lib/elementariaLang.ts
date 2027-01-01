/**
 * The texts that the components show or announce on their own (default
 * labels, placeholders, accessibility labels and errors). They are in English;
 * each project sets its own with `setElementariaLang()`, from whatever i18n
 * library it uses, and calls it again when its locale changes.
 */
export type ElementariaTexts = {
  /** BCP 47 locale for dates (`DateInput`) */
  locale: string;
  close: string;
  closeAlert: string;
  /** Button of a notification that opens what does not fit in it */
  viewDetails: string;
  cancel: string;
  confirm: string;
  save: string;
  clear: string;
  search: string;
  retry: string;
  previous: string;
  next: string;
  complete: string;
  loadingResults: string;
  noResults: string;
  loadResultsError: string;
  typeToSearch: string;
  enterValue: string;
  editableHint: string;
  requiredField: string;
  showPassword: string;
  hidePassword: string;
  selectFile: string;
  selectFiles: string;
  clickToUpload: string;
  fileReadError: string;
  fileRejected: (name: string) => string;
  /** After the first names of a long selection: `and 11 more` */
  moreFiles: (count: number) => string;
  removeFile: (name: string) => string;
  selectAllRows: string;
  selectRow: (row: number) => string;
  /** Count of a `BulkActionBar`: `3 selected` */
  selectedCount: (count: number) => string;
  clearSelection: string;
  bulkActions: string;
  previousPage: string;
  nextPage: string;
  /**
   * `1-10 of 30`. With the `total` of the pagination, `range` is
   * `1–25`, `total` the row count and `formattedTotal` that count formatted
   * with `locale` (`1,234`); without it, `formattedTotal` is undefined
   */
  pageRange: (range: string, total: number, formattedTotal?: string) => string;
  /** Accessible name of the page size select of a table */
  rowsPerPage?: string;
  /** Each option of that select: `25 per page` */
  perPageOption?: (count: number) => string;
  /**
   * Accessible state of a sortable column header (native). Optional so that
   * a complete `ElementariaTexts` written before them still type-checks; a
   * missing one is read in English
   */
  sortedAscending?: string;
  sortedDescending?: string;
  notSorted?: string;
  date: string;
  today: string;
  noDate: string;
  selectDate: string;
  changeMonthAndYear: string;
  previousMonth: string;
  nextMonth: string;
  previousYear: string;
  nextYear: string;
  previousYears: string;
  nextYears: string;
  quantity: string;
  decreaseQuantity: string;
  increaseQuantity: string;
  step: (step: number, title: string) => string;
  /** The tab of a `TabBar` that opens the rest of the destinations */
  more: string;
  /** Accessible name of a navigation item with a count: `Inbox, 3` */
  navBadge: (label: string, count: number) => string;
};

export const defaultElementariaTexts: ElementariaTexts = {
  locale: 'en-US',
  close: 'Close',
  closeAlert: 'Close notice',
  viewDetails: 'View details',
  cancel: 'Cancel',
  confirm: 'Confirm',
  save: 'Save',
  clear: 'Clear',
  search: 'Search',
  retry: 'Retry',
  previous: 'Previous',
  next: 'Next',
  complete: 'Complete',
  loadingResults: 'Loading results',
  noResults: 'No results',
  loadResultsError: "We couldn't load the results.",
  typeToSearch: 'Type to search...',
  enterValue: 'Enter a value...',
  editableHint: 'Enter to save · Esc to cancel',
  requiredField: 'This field is required',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  selectFile: 'Choose a file',
  selectFiles: 'Choose files',
  clickToUpload: 'Click to upload files',
  fileReadError: "We couldn't read the file. Try again.",
  fileRejected: (name) =>
    `We don't accept the format of ${name}. Choose another file.`,
  moreFiles: (count) => `and ${count} more`,
  removeFile: (name) => `Remove ${name}`,
  selectAllRows: 'Select all rows',
  selectRow: (row) => `Select row ${row}`,
  selectedCount: (count) => `${count} selected`,
  clearSelection: 'Clear selection',
  bulkActions: 'Actions on the selection',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  pageRange: (range, total, formattedTotal) =>
    `${range} of ${formattedTotal ?? total}`,
  rowsPerPage: 'Rows per page',
  perPageOption: (count) => `${count} per page`,
  sortedAscending: 'sorted ascending',
  sortedDescending: 'sorted descending',
  notSorted: 'not sorted',
  date: 'Date',
  today: 'Today',
  noDate: 'No date',
  selectDate: 'Choose a date',
  changeMonthAndYear: 'Change month and year',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  previousYear: 'Previous year',
  nextYear: 'Next year',
  previousYears: 'Previous years',
  nextYears: 'Next years',
  quantity: 'Quantity',
  decreaseQuantity: 'Decrease quantity',
  increaseQuantity: 'Increase quantity',
  step: (step, title) => `Step ${step}: ${title}`,
  more: 'More',
  navBadge: (label, count) => `${label}, ${count}`,
};

let texts = defaultElementariaTexts;

const listeners = new Set<() => void>();

/**
 * Replaces the texts: the given ones over the English defaults. Components
 * using `useElementariaLang()` render again.
 */
export function setElementariaLang(next: Partial<ElementariaTexts>): void {
  texts = { ...defaultElementariaTexts, ...next };

  listeners.forEach((listener) => listener());
}

/** The current texts, for code outside React components */
export function getElementariaLang(): ElementariaTexts {
  return texts;
}

/** Calls `listener` whenever the texts change; returns the unsubscribe */
export function subscribeElementariaLang(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
