import { useState } from 'react';

import { FileUploader } from '@/components/ui/file-uploader';

function createAttachments() {
  return [
    new File(['contenido'], 'contrato.pdf', { type: 'application/pdf' }),
    new File(['<cfdi />'], 'factura.xml', { type: 'text/xml' }),
  ];
}

export function FileUploaderListOnly() {
  const [files, setFiles] = useState<File[]>(createAttachments);

  return (
    <FileUploader
      containerClassName="w-full max-w-md"
      files={files}
      onChange={setFiles}
    />
  );
}
