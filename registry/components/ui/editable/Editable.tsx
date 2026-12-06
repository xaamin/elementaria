import { Check, PencilIcon, X } from 'lucide-react-native';
import { ReactNode, useRef, useState } from 'react';
import { Platform } from 'react-native';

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
  /**
   * `buttons` (default) saves and cancels with its buttons; `keyboard` has no
   * buttons: Enter or the return key saves, Escape cancels and leaving the
   * field saves a valid value (an invalid one goes back to the previous)
   */
  actions?: 'buttons' | 'keyboard';
}

const Editable = ({
  label,
  value: initialValue,
  onSave,
  validate,
  required = false,
  type = 'text',
  placeholder: placeholderProp,
  actions = 'buttons',
  ...inputProps
}: EditableProps) => {
  const { enterValue, requiredField, save, cancel, editableHint } =
    useElementariaLang();

  const withKeyboard = actions === 'keyboard';

  // Saving or cancelling unmounts the field, which can blur it once more
  const closing = useRef(false);

  const placeholder = placeholderProp ?? enterValue;

  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState<string>(`${initialValue ?? ''}`);
  const [error, setError] = useState('');

  const handleEdit = () => {
    closing.current = false;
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

    closing.current = true;
    setIsEditing(false);
    setError('');
    onSave(value);
  };

  const handleCancel = () => {
    closing.current = true;
    setValue(`${initialValue ?? ''}`);
    setIsEditing(false);
    setError('');
  };

  const handlevalueChange = (newValue: string) => {
    setValue(newValue);
    setError(validateField(newValue) || '');
  };

  const handleKeyPress: NonNullable<InputTextProps['onKeyPress']> = (e) => {
    // With the keyboard, Enter saves through onSubmitEditing
    if (e.nativeEvent.key === 'Enter' && !error && !withKeyboard) {
      handleSave();
    }
    if (e.nativeEvent.key === 'Escape') {
      handleCancel();
    }
  };

  const handleBlur = () => {
    if (closing.current) {
      return;
    }

    if (validateField(value)) {
      handleCancel();

      return;
    }

    if (value === `${initialValue ?? ''}`) {
      closing.current = true;
      setIsEditing(false);

      return;
    }

    handleSave();
  };

  const keyboardProps = withKeyboard
    ? {
        returnKeyType: 'done' as const,
        onSubmitEditing: handleSave,
        onBlur: handleBlur,
        helpText: Platform.OS === 'web' ? editableHint : undefined,
      }
    : {};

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
              {...keyboardProps}
              {...inputProps}
            />
          </VStack>

          {!withKeyboard && (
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
          )}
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
