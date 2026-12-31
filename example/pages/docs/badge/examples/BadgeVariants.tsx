import { Badge } from '@/components/ui/badge';
import { HStack } from '@/components/ui/hstack';

export function BadgeVariants() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      <Badge variant="primary">Nueva</Badge>
      <Badge variant="success">Pagada</Badge>
      <Badge variant="warning">Pendiente</Badge>
      <Badge variant="danger">Cancelada</Badge>
      <Badge variant="info">En revision</Badge>
      <Badge variant="secondary">Borrador</Badge>
      <Badge variant="dark">Archivada</Badge>
      <Badge variant="light">Sin asignar</Badge>
      <Badge variant="neutral">Sin estado</Badge>
    </HStack>
  );
}
