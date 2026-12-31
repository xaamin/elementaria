import { useState } from 'react';

import { FileUploader } from '@/components/ui/file-uploader';

export function FileUploaderBasic() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <FileUploader
      containerClassName="w-full max-w-md"
      files={files}
      onChange={setFiles}
      hideOnSelectFiles
      multiple
    />
  );
}
