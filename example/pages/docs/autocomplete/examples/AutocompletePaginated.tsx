import { useState } from 'react';

import { Autocomplete } from '@/components/ui/autocomplete';
import type { AutocompleteSearchResult } from '@/components/ui/autocomplete';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type Customer = { id: number; name: string };

const customers: Customer[] = Array.from({ length: 40 }, (_, index) => ({
  id: index + 1,
  name: `Cliente ${index + 1}`,
}));

const pageSize = 10;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function searchCustomers(
  keyword: string,
  page: number,
): Promise<AutocompleteSearchResult<Customer>> {
  await wait(400);

  const matches = customers.filter((customer) =>
    customer.name.toLowerCase().includes(keyword.toLowerCase()),
  );

  const start = (page - 1) * pageSize;

  return {
    data: matches.slice(start, start + pageSize),
    hasMore: start + pageSize < matches.length,
  };
}

export function AutocompletePaginated() {
  const [selected, setSelected] = useState<Customer | null>(null);

  return (
    <VStack className="h-80 w-full max-w-sm gap-2">
      <Text size="sm">Cliente: {selected?.name ?? 'Ninguno'}</Text>
      <Autocomplete<Customer>
        placeholder="Escribe cliente"
        listContainerStyle={{ maxHeight: 240 }}
        onSearch={searchCustomers}
        onSelect={setSelected}
        keyExtractor={(customer) => String(customer.id)}
        renderItem={({ item }) => <Text className="p-3">{item.name}</Text>}
      />
    </VStack>
  );
}
