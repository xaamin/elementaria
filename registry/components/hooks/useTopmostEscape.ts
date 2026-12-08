import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

/** The overlays open now (drawers, modals, dialogs), the last one on top */
const openOverlays: object[] = [];

/** The overlay the Escape being released closes, while that key is handled */
let escapeTarget: object | null | undefined;

let listeners = 0;

/**
 * Runs before the overlays' own listeners (capture on `window`): notes which overlay is on top
 * when Escape is released, and forgets it once every listener had its turn
 */
const noteEscapeTarget = (event: KeyboardEvent) => {
  if (event.key !== 'Escape') {
    return;
  }

  escapeTarget = openOverlays.at(-1) ?? null;

  setTimeout(() => {
    escapeTarget = undefined;
  }, 0);
};

/**
 * On web every open Gluestack overlay closes when Escape is released, so with a drawer over
 * another both close. While `isOpen`, the overlay joins a stack of the open ones, and the
 * returned function reports whether the current close request is that key closing another
 * overlay, the one on top: then it must be ignored. Android's back button already closes only
 * the last one
 */
export function useTopmostEscape(isOpen: boolean) {
  const overlay = useRef({}).current;

  const tracking = Platform.OS === 'web' && isOpen;

  useEffect(() => {
    if (!tracking) {
      return;
    }

    openOverlays.push(overlay);

    if (listeners === 0) {
      window.addEventListener('keyup', noteEscapeTarget, true);
    }

    listeners += 1;

    return () => {
      const index = openOverlays.indexOf(overlay);

      if (index >= 0) {
        openOverlays.splice(index, 1);
      }

      listeners -= 1;

      if (listeners === 0) {
        window.removeEventListener('keyup', noteEscapeTarget, true);
      }
    };
  }, [tracking]);

  return () => escapeTarget !== undefined && escapeTarget !== overlay;
}
