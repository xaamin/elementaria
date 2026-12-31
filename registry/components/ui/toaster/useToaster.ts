import { useContext } from 'react';

import { ToasterContext } from './ToasterContext';
import type { ToasterController } from './types';

/**
 * Shows notifications in the stack of the nearest `ToasterProvider`
 * (mount one outside of `UIThemeProvider`): `success`, `danger`, `warning`,
 * `info` or `show`, and `dismiss`/`dismissAll`.
 */
export function useToaster(): ToasterController {
  const controller = useContext(ToasterContext);

  if (!controller) {
    throw new Error(
      'useToaster needs a ToasterProvider (mount one outside of UIThemeProvider).',
    );
  }

  return controller;
}
