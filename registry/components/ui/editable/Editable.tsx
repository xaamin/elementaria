import { Check, PencilIcon, X } from 'lucide-react-native';
import { ReactNode, useState } from 'react';

import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { Button } from '../button';
import type { InputTextProps } from '../form';
import { Input } from '../form';
import { HStack } from '../hstack';
import { Pressable } from '../pressable';
import { Text } from '../text';
import { VStack } from '../vstack';

export interface EditableProps {
  label: ReactNode;
  value?: string | number;
  required?: boolean;
  type?: InputTextProps['type'];
  placeholder?: ReactNode;
  onSave: (value: string) => void;
  validate?: (value: string) => string | void;
}

const Editable = ({
  label,
  value: initialValue,
  onSave,
  validate,
  required = false,
  type = 'text',
  placeholder: placeholderProp,
  ...inputProps
}: EditableProps) => {
  const { enterValue, requiredField, save, cancel } = useElementariaLang();

  const placeholder = placeholderProp ?? enterValue;

  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState<string>(`${initialValue ?? ''}`);
  const [error, setError] = useState('');

  const handleEdit = () => {
    setError(validateField(value) || '');
    setIsEditing(true);
  };

  const validateField = (value: string) => {
    if (required && !value.trim()) {
      return requiredField;
    }

    if (validate) {
      return validate(value);
    }

    return '';
  };

  const handleSave = () => {
    const validationError = validateField(value);

    if (validationError) {
      setError(validationError);

      return;
    }

    setIsEditing(false);
    setError('');
    onSave(value);
  };

  const handleCancel = () => {
    setValue(`${initialValue ?? ''}`);
    setIsEditing(false);
    setError('');
  };

  const handlevalueChange = (newValue: string) => {
    setValue(newValue);
    setError(validateField(newValue) || '');
  };

  const handleKeyPress: NonNullable<InputTextProps['onKeyPress']> = (e) => {
    if (e.nativeEvent.key === 'Enter' && !error) {
      handleSave();
    }
    if (e.nativeEvent.key === 'Escape') {
      handleCancel();
    }
  };

  const labelDisplay = label || placeholder;

  return (
    <>
      {isEditing && (
        <HStack className="gap-2 grow">
          <VStack className="grow">
            <Input
              inputClassName="h-14"
              size="lg"
              value={value}
              onChangeText={handlevalueChange}
              placeholder={
                typeof placeholder === 'string' ? placeholder : undefined
              }
              autoFocus
              type={type}
              error={error}
              isFieldDirty={value !== undefined}
              onKeyPress={handleKeyPress}
              accessibilityLabel={typeof label === 'string' ? label : undefined}
              {...inputProps}
            />
          </VStack>

          <HStack className="gap-2">
            <Button
              variant="primary"
              disabled={!!error}
              accessibilityLabel={save}
              onPress={handleSave}
            >
              <Check
                size={16}
                color="white"
              />
            </Button>
            <Button
              variant="secondary"
              accessibilityLabel={cancel}
              onPress={handleCancel}
            >
              <X size={16} />
            </Button>
          </HStack>
        </HStack>
      )}

      {!isEditing && (
        <Pressable
          accessibilityRole="button"
          onPress={handleEdit}
        >
          <HStack className="items-center gap-2">
            <HStack>
              {typeof labelDisplay === 'string' ? (
                <Text className="font-medium">{labelDisplay}</Text>
              ) : (
                labelDisplay
              )}
            </HStack>
            <PencilIcon
              size={16}
              className="text-background-300 hover:text-background-700"
            />
          </HStack>
        </Pressable>
      )}
    </>
  );
};

export { Editable };
