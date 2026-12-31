import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';

const tags = ['Facturacion', 'Inventario', 'Ventas', 'Compras', 'Reportes'];

export function HStackWrap() {
  return (
    <HStack
      space="sm"
      className="max-w-xs flex-wrap justify-center"
    >
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant="info"
        >
          {tag}
        </Badge>
      ))}
    </HStack>
  );
}
