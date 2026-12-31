import { useState } from 'react';

import { Autocomplete } from '@/components/ui/autocomplete';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const branches = ['Centro', 'Norte', 'Sur', 'Aeropuerto', 'Plaza Mayor'];

async function searchBranches(keyword: string) {
  return branches.filter((branch) =>
    branch.toLowerCase().includes(keyword.toLowerCase()),
  );
}

export function AutocompleteSearchOnEmpty() {
  const [branch, setBranch] = useState('');

  return (
    <VStack className="h-72 w-full max-w-sm gap-2">
      <Text size="sm">Sucursal: {branch || 'Ninguna'}</Text>
      <Autocomplete<string>
        placeholder="Enfoca para ver todas las sucursales"
        searchOnEmpty
        onSearch={searchBranches}
        onSelect={setBranch}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text className="p-3">{item}</Text>}
      />
    </VStack>
  );
}
