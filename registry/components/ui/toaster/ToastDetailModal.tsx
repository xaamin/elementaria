import type { ReactNode } from 'react';

import { useElementariaLang } from '@/components/hooks/useElementariaLang';

import { Button } from '../button';
import { Modal } from '../modal';
import { Text } from '../text';

export type ToastDetailModalProps = {
  /** The detail on screen; `null` closes the modal */
  detail: { title: string; content: ReactNode } | null;
  onClose: () => void;
};

/** The detail of a notification («View details»), so it does not crowd the page */
const ToastDetailModal = ({ detail, onClose }: ToastDetailModalProps) => {
  const { close } = useElementariaLang();

  return (
    <Modal
      isOpen={!!detail}
      onClose={onClose}
      size="md"
    >
      <Modal.Header closable>{detail?.title ?? ''}</Modal.Header>

      <Modal.Body>
        {typeof detail?.content === 'string' && <Text>{detail.content}</Text>}

        {typeof detail?.content !== 'string' && detail?.content}
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="light"
          onPress={onClose}
        >
          {close}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export { ToastDetailModal };
