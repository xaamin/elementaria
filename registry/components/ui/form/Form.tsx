import type { ComponentPropsWithoutRef, FormEvent } from 'react';
import { Platform } from 'react-native';

import { cn } from '@/components/cn';
import { VStack } from '@/components/ui/vstack';
import type { VStackProps } from '@/components/ui/vstack';

import { Check } from './Check';
import { Checkbox } from './Checkbox';
import { DateInput } from './DateInput';
import { Group } from './Group';
import { HelperText } from './HelperText';
import { Input } from './Input';
import { Label } from './Label';
import { Radio } from './Radio';
import { RadioGroup } from './RadioGroup';
import { Select } from './Select';
import { Textarea } from './Textarea';

const noOp = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

export type FormProps =
  ComponentPropsWithoutRef<'form'> | Omit<VStackProps, 'ref'>;

const FormWrapper = (props: FormProps) => {
  const { className, ...rest } = props;

  return (
    <VStack className="flex-1">
      {Platform.OS === 'web' && (
        <form
          onSubmit={noOp}
          {...(rest as ComponentPropsWithoutRef<'form'>)}
          className={cn('flex flex-1 flex-col gap-4', className)}
        />
      )}
      {Platform.OS !== 'web' && (
        <VStack
          {...(rest as Omit<VStackProps, 'ref'>)}
          className={cn('flex flex-1 flex-col gap-4', className)}
        />
      )}
    </VStack>
  );
};

const Form = Object.assign(FormWrapper, {
  Checkbox,
  Select,
  Group,
  Label,
  Input,
  Check,
  DateInput,
  Radio,
  RadioGroup,
  HelperText,
  Textarea,
});

export { Form };
