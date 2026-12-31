import { useState } from 'react';

import { FileUploader } from '@/components/ui/file-uploader';

export function FileUploaderAccept() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <FileUploader
      label="Selecciona el XML y el PDF de la factura"
      accept=".xml,.pdf"
      containerClassName="w-full max-w-md"
      files={files}
      onChange={setFiles}
      hideOnSelectFiles
      multiple
    />
  );
}
