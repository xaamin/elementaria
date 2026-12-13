import { useMemo, type ComponentProps, type ReactNode } from 'react';
import type { View } from 'react-native';

import { cn } from '@/components/cn';
import { RadioGroup as TheRadioGroupPrimitive } from '@/components/z/radio';

import { accessibleName } from '../accessibility';
import { withFrozenProps } from '../primitive';
import type { ErrorItem } from './Error';
import { InputWrapper } from './InputWrapper';
import { Radio } from './Radio';
import { RadioGroupContext } from './radioGroupContext';

type RadioGroupPrimitiveProps = ComponentProps<typeof View> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  name?: string;
  orientation?: 'vertical' | 'horizontal';
};

const TheRadioGroup = withFrozenProps<RadioGroupPrimitiveProps>(
  TheRadioGroupPrimitive,
);

/** An option of a `RadioGroup` */
export type RadioGroupOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = {
  /** Visible label; a string label also names the group */
  label?: ReactNode;
  /** Selected value: with it, the group is controlled */
  value?: string;
  /** Initial value of an uncontrolled group */
  defaultValue?: string;
  /** Called with the value the user selects */
  onChange?: (value: string) => void;
  /** The radios to draw; without it, the `Radio` children */
  options?: RadioGroupOption[];
  /** `Radio` children (`value` and `label`), used when there are no `options` */
  children?: ReactNode;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  /** Like the other fields: `error` shows with `isInvalid` or `isFieldDirty` */
  isFieldDirty?: boolean;
  error?: ErrorItem;
  helpText?: ReactNode;
  /** `vertical` (default) stacks the radios; `horizontal` wraps them in rows */
  orientation?: 'vertical' | 'horizontal';
  /** Name of the radio inputs on the web */
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Class of the radios container */
  className?: string;
  /** Class of the field (label, radios, help and error) */
  containerClassName?: string;
  'aria-label'?: string;
  accessibilityLabel?: string;
  testID?: string;
};

const RadioGroup = (props: RadioGroupProps) => {
  const {
    label,
    value,
    defaultValue,
    onChange,
    options,
    children,
    isDisabled,
    isInvalid,
    isRequired,
    isFieldDirty,
    error,
    helpText,
    orientation = 'vertical',
    name,
    size,
    className,
    containerClassName,
    testID,
  } = props;

  const ariaLabel = accessibleName(props, label);

  const context = useMemo(() => ({ size }), [size]);

  return (
    <InputWrapper
      label={label}
      error={error}
      isInvalid={isInvalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
      isFieldDirty={isFieldDirty}
      helpText={helpText}
      containerClassName={containerClassName}
    >
      <RadioGroupContext.Provider value={context}>
        <TheRadioGroup
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          isDisabled={isDisabled}
          isInvalid={isInvalid || (!!error && isFieldDirty)}
          isRequired={isRequired}
          name={name}
          orientation={orientation}
          aria-label={ariaLabel}
          testID={testID}
          className={cn(
            orientation === 'horizontal' && 'flex-row flex-wrap gap-x-6',
            className,
          )}
        >
          {options
            ? options.map((option) => (
                <Radio
                  key={option.value}
                  value={option.value}
                  label={option.label}
                  disabled={option.disabled}
                />
              ))
            : children}
        </TheRadioGroup>
      </RadioGroupContext.Provider>
    </InputWrapper>
  );
};

export { RadioGroup };
