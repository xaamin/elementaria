import type { DocumentPickerAsset } from 'expo-document-picker';
import { getDocumentAsync } from 'expo-document-picker';
import { CloudUploadIcon } from 'lucide-react-native';
import { useRef, useState } from 'react';
import { Platform } from 'react-native';

import { cn } from '@/components/cn';
import { useElementariaLang } from '@/components/hooks/useElementariaLang';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';

import type { InputWrapperProps } from './InputWrapper';
import { InputWrapper } from './InputWrapper';
import { placeholderTextClassName } from './placeholder';

export type FileInputAsset = DocumentPickerAsset;

/** The names shown of a selection; the rest are counted (`and 11 more`) */
const VISIBLE_FILES = 3;

export type FileInputProps = InputWrapperProps & {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  onChange?: (files: FileInputAsset[]) => void;
  onError?: (error: Error) => void;
};

const FileInput = (props: FileInputProps) => {
  const { selectFile, fileRejected, moreFiles } = useElementariaLang();

  const {
    children,
    label,
    error,
    disabled,
    isInvalid,
    isRequired,
    required,
    isDisabled,
    isReadOnly,
    size,
    containerClassName,
    isFieldDirty,
    helpText,
    accept,
    multiple = false,
    className,
    placeholder = selectFile,
    onChange,
    onError,
  } = props;

  const [files, setFiles] = useState<FileInputAsset[]>([]);
  const [selectionError, setSelectionError] = useState<string>();
  const [selecting, setSelecting] = useState(false);
  const pending = useRef(false);
  const blocked = disabled || isDisabled || isReadOnly || selecting;
  const hidden = files.length - VISIBLE_FILES;
  let selected = files
    .slice(0, VISIBLE_FILES)
    .map((file) => file.name)
    .join(', ');

  if (hidden > 0) {
    selected = `${selected} ${moreFiles(hidden)}`;
  }

  async function handlePress() {
    if (blocked || pending.current) {
      return;
    }

    pending.current = true;
    setSelecting(true);
    setSelectionError(undefined);

    try {
      const acceptedTypes =
        accept
          ?.split(',')
          .map((type) => type.trim())
          .filter(Boolean) ?? [];
      let type: string | string[] = '*/*';

      if (Platform.OS === 'web') {
        type = accept || '*/*';
      } else if (
        acceptedTypes.length &&
        acceptedTypes.every((item) => item.includes('/'))
      ) {
        type = acceptedTypes;
      }

      const selection = await getDocumentAsync({
        type,
        multiple,
        copyToCacheDirectory: true,
        base64: false,
      });

      if (selection.canceled) {
        return;
      }

      const rejected = selection.assets.find(
        (asset) =>
          acceptedTypes.length > 0 &&
          !acceptedTypes.some((item) => {
            if (item === '*' || item === '*/*') {
              return true;
            }

            if (item.startsWith('.')) {
              return asset.name.toLowerCase().endsWith(item.toLowerCase());
            }

            if (item.endsWith('/*')) {
              return asset.mimeType?.startsWith(item.slice(0, -1));
            }

            return asset.mimeType === item;
          }),
      );

      if (rejected) {
        throw new Error(fileRejected(rejected.name));
      }

      setFiles(selection.assets);
      onChange?.(selection.assets);
    } catch (caughtError) {
      const normalizedError =
        caughtError instanceof Error
          ? caughtError
          : new Error(String(caughtError));

      setSelectionError(normalizedError.message);
      onError?.(normalizedError);
    } finally {
      pending.current = false;
      setSelecting(false);
    }
  }

  return (
    <InputWrapper
      label={label}
      error={selectionError || error}
      isInvalid={!!selectionError || isInvalid}
      isRequired={isRequired || required}
      isDisabled={isDisabled || disabled}
      isReadOnly={isReadOnly}
      size={size}
      containerClassName={containerClassName}
      isFieldDirty={isFieldDirty}
      helpText={helpText}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={typeof label === 'string' ? label : placeholder}
        accessibilityState={{ disabled: !!blocked, busy: selecting }}
        disabled={!!blocked}
        onPress={handlePress}
        className={cn(
          'min-w-0 flex-row flex-wrap items-center gap-3 rounded-md border border-dashed border-outline-300 p-4',
          blocked && 'opacity-50',
          className,
        )}
      >
        <CloudUploadIcon
          size={20}
          color="currentColor"
        />
        <Text
          className={cn(
            'min-w-0 flex-1',
            files.length ? 'text-typography-700' : placeholderTextClassName,
          )}
        >
          {files.length ? selected : placeholder}
        </Text>
      </Pressable>
      {children}
    </InputWrapper>
  );
};

export { FileInput };
