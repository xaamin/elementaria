import { ReactNode } from 'react';

import { useElementariaLang } from '@/components/hooks/useElementariaLang';
import { Button } from '@/components/ui/button';
import type { ButtonVariant } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';

import { AlertDialog } from '../alert-dialog';
import { TEXT_TITLE } from '../typography';

export interface ConfirmProps {
  isOpen?: boolean;
  title: ReactNode;
  description?: ReactNode;
  cancelText?: ReactNode;
  confirmText?: ReactNode;
  /** The color of the confirm button: `danger` for what cannot be undone. `primary` by default */
  confirmVariant?: ButtonVariant;
  children?: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

const Confirm = ({
  isOpen,
  title,
  description,
  children,
  cancelText,
  confirmText,
  confirmVariant,
  onConfirm,
  onCancel,
}: ConfirmProps) => {
  const { cancel, confirm } = useElementariaLang();

  return (
    <AlertDialog
      isOpen={isOpen}
      onClose={onCancel}
      size="md"
    >
      <AlertDialog.Header>
        <Heading
          className={`${TEXT_TITLE} text-typography-950 font-medium`}
          size="md"
        >
          {title}
        </Heading>
      </AlertDialog.Header>
      <AlertDialog.Body className="mt-3 mb-4">
        <ScrollView className="space-y-2 flex-1">
          {description && <Text size="sm">{description}</Text>}

          {children}
        </ScrollView>
      </AlertDialog.Body>
      <AlertDialog.Footer className="">
        <Button
          variant="outline"
          size="md"
          onPress={onCancel}
        >
          {cancelText ?? cancel}
        </Button>
        <Button
          size="md"
          variant={confirmVariant}
          onPress={onConfirm}
        >
          {confirmText ?? confirm}
        </Button>
      </AlertDialog.Footer>
    </AlertDialog>
  );
};

export { Confirm };
