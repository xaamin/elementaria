import type { ComponentProps } from 'react';
import type { TextInput, View } from 'react-native';

import { cn } from '@/components/cn';
import {
  TextareaInput as TheTextareaInput,
  Textarea as TheTextareaPrimitive,
} from '@/components/z/textarea';

import { accessibleName } from '../accessibility';
import { withFrozenProps } from '../primitive';
import { TEXT_BODY } from '../typography';
import type { InputWrapperProps } from './InputWrapper';
import { InputWrapper } from './InputWrapper';
import { placeholderClassName } from './placeholder';

type TextareaRootProps = ComponentProps<typeof View> & {
  variant?: string | number;
  size?: string | number;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
};

type TextareaInputProps = ComponentProps<typeof TextInput> & {
  type?: 'text' | 'password';
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  size?: string | number;
};

const TheTextarea = withFrozenProps<TextareaRootProps, 'variant' | 'size'>(
  TheTextareaPrimitive,
);

const TextareaInput = withFrozenProps<TextareaInputProps, 'size'>(
  TheTextareaInput,
);

export type TextareaProps = Omit<
  TextareaInputProps,
  keyof InputWrapperProps | 'style' | 'ref'
> &
  InputWrapperProps & {
    style?: TextareaRootProps['style'] & TextareaInputProps['style'];
    variant?: TextareaRootProps['variant'];
    disabled?: boolean;
    readonly?: boolean;
  };

const Textarea = (props: TextareaProps) => {
  const {
    label,
    error,
    isFieldDirty,
    disabled,
    readonly,
    isInvalid,
    required,
    helpText,
    ...rest
  } = props;

  return (
    <InputWrapper
      {...props}
      isDisabled={props.isDisabled || disabled}
      isReadOnly={props.isReadOnly || readonly}
    >
      <TheTextarea
        size="md"
        isReadOnly={readonly}
        isInvalid={isInvalid}
        isDisabled={disabled}
        {...rest}
      >
        <TextareaInput
          {...rest}
          className={cn(
            rest.size === undefined && TEXT_BODY,
            placeholderClassName,
            rest.className,
          )}
          aria-label={accessibleName(rest, label)}
        />
      </TheTextarea>
    </InputWrapper>
  );
};

export { Textarea };
