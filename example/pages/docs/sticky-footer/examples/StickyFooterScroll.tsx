import { Box } from '@/components/ui/box';
import { Button } from '@/components/ui/button';
import { ScrollView } from '@/components/ui/scroll-view';
import { StickyFooter } from '@/components/ui/sticky-footer';
import { Text } from '@/components/ui/text';

const products = Array.from({ length: 10 }, (_, index) => index + 1);

export function StickyFooterScroll() {
  return (
    <Box className="relative h-64 w-full max-w-md overflow-hidden rounded-lg border border-outline-200">
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 96 }}>
        {products.map((product) => (
          <Text
            key={product}
            className="py-2"
          >
            {`Producto ${product}`}
          </Text>
        ))}
      </ScrollView>
      <StickyFooter className="border-t border-outline-200">
        <Button block>Continuar</Button>
      </StickyFooter>
    </Box>
  );
}
