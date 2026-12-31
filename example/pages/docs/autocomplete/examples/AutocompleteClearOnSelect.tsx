import { useState } from 'react';

import { Autocomplete } from '@/components/ui/autocomplete';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

type Product = { sku: string; name: string };

const products: Product[] = [
  { sku: 'CUA-01', name: 'Cuaderno profesional' },
  { sku: 'LAP-02', name: 'Lapiz del numero 2' },
  { sku: 'CAR-03', name: 'Carpeta tamano carta' },
  { sku: 'REG-04', name: 'Regla de 30 cm' },
];

async function searchProducts(keyword: string) {
  return products.filter(
    (product) =>
      product.sku.toLowerCase().includes(keyword.toLowerCase()) ||
      product.name.toLowerCase().includes(keyword.toLowerCase()),
  );
}

export function AutocompleteClearOnSelect() {
  const [text, setText] = useState('');

  const [added, setAdded] = useState<Product[]>([]);

  const add = (product: Product) => {
    setAdded((current) => [...current, product]);
    setText('');
  };

  return (
    <VStack className="h-72 w-full max-w-sm gap-2">
      <Autocomplete<Product>
        placeholder="Codigo o nombre del articulo"
        value={text}
        onChangeText={setText}
        onSearch={searchProducts}
        onSelect={add}
        keyExtractor={(product) => product.sku}
        renderItem={({ item }) => (
          <Text className="p-3">
            {item.sku} - {item.name}
          </Text>
        )}
      />
      <Text size="sm">
        Agregados: {added.map((product) => product.sku).join(', ') || 'Ninguno'}
      </Text>
    </VStack>
  );
}
