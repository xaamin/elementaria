import { useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'error';

/** Copies text with the browser clipboard and resets the state after 2 s. */
export function useClipboard() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(text);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    timer.current = setTimeout(() => setCopyState('idle'), 2000);
  };

  return { copyState, copy };
}
