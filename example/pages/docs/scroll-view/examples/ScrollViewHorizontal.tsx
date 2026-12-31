import { Box } from '@/components/ui/box';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';

const categories = ['Bebidas', 'Panaderia', 'Lacteos', 'Limpieza', 'Botanas'];

export function ScrollViewHorizontal() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="w-72 grow-0"
      contentContainerStyle={{ gap: 12 }}
    >
      {categories.map((category) => (
        <Box
          key={category}
          className="w-32 rounded-lg bg-background-100 p-4"
        >
          <Text>{category}</Text>
        </Box>
      ))}
    </ScrollView>
  );
}
