import type { ElementType, ReactNode } from 'react';

export type ToasterVariant =
  'neutral' | 'success' | 'danger' | 'warning' | 'info';

export type ToastAction = {
  /** Short text of the button, such as «Excel» next to a download icon */
  label: string;
  /** Icon before the text, for example one of `lucide-react-native` */
  icon?: ElementType;
  /** Full name when the short text needs context: «Download Excel» */
  accessibilityLabel?: string;
  /** Runs the action; the notification closes after it */
  onPress: () => void;
};

export type ToastOptions = {
  /** With the id of a notification on screen, replaces it instead of adding another */
  id?: string;
  title: string;
  description?: string;
  /** `neutral` by default; `success`, `danger`, `warning` and `info` add their icon */
  variant?: ToasterVariant;
  /**
   * Milliseconds on screen; `null` keeps it until the user closes it. 4000 by
   * default, and `null` for `danger` and for notifications with `detail`
   */
  duration?: number | null;
  /** Shows the close button; `true` by default */
  dismissible?: boolean;
  /** A button inside the notification, such as «Retry» or «Download» */
  action?: ToastAction;
  /** More buttons after `action`, such as one per file to download */
  actions?: ToastAction[];
  /**
   * More information that does not fit in the notification (the errors of a
   * request): a «View details» button opens it in a modal
   */
  detail?: ReactNode;
  /** Title of the detail modal; `title` by default */
  detailTitle?: string;
  /** Called once the notification leaves, by the user or by its time */
  onDismiss?: () => void;
};

/** The options of the shortcuts: the variant is in their name */
export type VariantToastOptions = Omit<ToastOptions, 'variant'>;

export type ToasterController = {
  /** Shows a notification and returns its id */
  show: (options: ToastOptions) => string;
  success: (options: VariantToastOptions) => string;
  danger: (options: VariantToastOptions) => string;
  warning: (options: VariantToastOptions) => string;
  info: (options: VariantToastOptions) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
};

/**
 * Where the stack goes: `auto` puts it at the bottom right in wide windows and
 * at the top on phones (away from the tabs and floating buttons)
 */
export type ToasterPlacement = 'auto' | 'top' | 'bottom-right';

export type ToasterProviderProps = {
  children?: ReactNode;
  placement?: ToasterPlacement;
  /** Cards that peek behind the first one while the stack is collapsed; 3 by default */
  visibleToasts?: number;
  /** Cards shown when the stack expands; the rest wait their turn. 5 by default */
  expandedToasts?: number;
};
