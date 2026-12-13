import { useContext, useEffect, useId } from 'react';

import { ToasterAvoidContext, type ToasterAvoidArea } from './ToasterContext';

/**
 * Keeps the notifications clear of a floating element (the `Fab`): while it is
 * on the same side as the stack, the stack goes up above it. Pass `null` when
 * the element is not on screen. Outside a `ToasterProvider` it does nothing
 */
export function useToasterAvoid(area: ToasterAvoidArea | null) {
  const avoid = useContext(ToasterAvoidContext);

  const key = useId();

  const side = area?.side;

  const top = area?.top;

  useEffect(() => {
    if (side === undefined || top === undefined) {
      avoid(key, null);

      return;
    }

    avoid(key, { side, top });

    return () => avoid(key, null);
  }, [avoid, key, side, top]);
}
