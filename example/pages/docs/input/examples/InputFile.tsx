import { useState } from 'react';

import { Input } from '@/components/ui/form';
import type { FileInputAsset } from '@/components/ui/form';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export function InputFile() {
  const [files, setFiles] = useState<FileInputAsset[]>([]);
  const [error, setError] = useState('');

  const select = (assets: FileInputAsset[]) => {
    setError('');
    setFiles(assets);
  };

  return (
    <VStack className="w-full max-w-sm gap-2">
      <Input
        type="file"
        label="Comprobantes"
        placeholder="Seleccionar PDF o XML"
        accept=".pdf,.xml"
        multiple
        onChange={select}
        onError={(reason) => setError(reason.message)}
      />
      {files.length > 0 && (
        <Text size="sm">{files.length} archivo(s) listo(s) para subir</Text>
      )}
      {!!error && (
        <Text
          size="sm"
          className="text-error-600"
        >
          {error}
        </Text>
      )}
    </VStack>
  );
}
