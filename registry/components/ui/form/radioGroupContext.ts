import { createContext, useContext } from 'react';

/** What a `Radio` inside a `RadioGroup` takes from it */
export type RadioGroupContextValue = {
  size?: 'sm' | 'md' | 'lg';
};

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(
  null,
);

/** The enclosing `RadioGroup`, or `null` for a standalone `Radio` */
export function useRadioGroupContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}
