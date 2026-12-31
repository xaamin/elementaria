import { useState } from 'react';

import { Autocomplete } from '@/components/ui/autocomplete';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type Product = { id: string; name: string };

const products: Product[] = [
  { id: '1', name: 'Cuaderno profesional' },
  { id: '2', name: 'Lapiz del numero 2' },
  { id: '3', name: 'Carpeta tamano carta' },
  { id: '4', name: 'Regla de 30 cm' },
  { id: '5', name: 'Goma de borrar' },
];

async function searchProducts(keyword: string) {
  return products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase()),
  );
}

export function AutocompleteBasic() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <VStack className="h-72 w-full max-w-sm gap-2">
      <Text size="sm">Seleccion: {selected?.name ?? 'Ninguna'}</Text>
      <Autocomplete<Product>
        placeholder="Busca cuaderno, lapiz o regla"
        onSearch={searchProducts}
        onSelect={setSelected}
        keyExtractor={(product) => product.id}
        renderItem={({ item }) => <Text className="p-3">{item.name}</Text>}
      />
    </VStack>
  );
}
