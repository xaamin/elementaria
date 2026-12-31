import { Box } from '@/components/ui/box';
import { Col, Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

const items = ['Ventas', 'Pedidos', 'Clientes', 'Productos'];

export function GridResponsive() {
  return (
    <Grid gap={3}>
      {items.map((item) => (
        <Col
          key={item}
          xs={12}
          sm={6}
          lg={3}
        >
          <Box className="rounded-lg border border-outline-200 p-4">
            <Text>{item}</Text>
          </Box>
        </Col>
      ))}
    </Grid>
  );
}
