import { createContext } from 'react';

import type { ToasterController } from './types';

/** The controller of the nearest `ToasterProvider`; `null` outside of it */
export const ToasterContext = createContext<ToasterController | null>(null);

/** Space a floating element takes at the bottom of the window, which the stack keeps clear */
export type ToasterAvoidArea = {
  side: 'left' | 'right';
  /** Distance from the bottom of the window to the top of the element */
  top: number;
};

/** Registers (or, with `null`, frees) the space of a floating element; a no-op outside the provider */
export const ToasterAvoidContext = createContext<
  (key: string, area: ToasterAvoidArea | null) => void
>(() => undefined);
