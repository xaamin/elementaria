import { useState } from 'react';

import { Checkbox } from '@/components/ui/form';

export function CheckboxBasic() {
  const [remember, setRemember] = useState(false);

  return (
    <Checkbox
      isChecked={remember}
      onChange={setRemember}
    >
      Recordar este dispositivo
    </Checkbox>
  );
}
