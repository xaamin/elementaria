import { useState } from 'react';

import { FileUploader } from '@/components/ui/file-uploader';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function FileUploaderCustomDelete() {
  const [files, setFiles] = useState<File[]>([]);

  const [removed, setRemoved] = useState('');

  const remove = (index: number, file?: File) => {
    setFiles((current) => current.filter((_, position) => position !== index));
    setRemoved(file?.name ?? '');
  };

  return (
    <VStack className="w-full max-w-md gap-2">
      <FileUploader
        files={files}
        onChange={setFiles}
        onDelete={remove}
        hideOnSelectFiles
        multiple
      />
      {!!removed && <Text size="sm">Eliminado: {removed}</Text>}
    </VStack>
  );
}
