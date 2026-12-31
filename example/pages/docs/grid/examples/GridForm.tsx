import { Box } from '@/components/ui/box';
import { Input } from '@/components/ui/form';
import { Col, Row } from '@/components/ui/grid';

export function GridForm() {
  return (
    <Box className="w-full">
      <Row gap={4}>
        <Col
          xs={12}
          md={6}
        >
          <Input
            label="Nombre"
            placeholder="Nombre del cliente"
          />
        </Col>
        <Col
          xs={12}
          md={6}
        >
          <Input
            label="Correo"
            placeholder="cliente@ejemplo.com"
          />
        </Col>
        <Col xs={12}>
          <Input
            label="Direccion"
            placeholder="Calle, numero y colonia"
          />
        </Col>
      </Row>
    </Box>
  );
}
