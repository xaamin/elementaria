import { useSyncExternalStore } from 'react';

import {
  type ElementariaTexts,
  getElementariaLang,
  subscribeElementariaLang,
} from '@/components/lib/elementariaLang';

/**
 * The texts of the components (`setElementariaLang()`); the component renders
 * again when they change
 */
export function useElementariaLang(): ElementariaTexts {
  return useSyncExternalStore(
    subscribeElementariaLang,
    getElementariaLang,
    getElementariaLang,
  );
}
