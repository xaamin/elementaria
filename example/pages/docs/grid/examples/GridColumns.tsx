import { Box } from '@/components/ui/box';
import { Col, Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

const spans = [12, 6, 6, 4, 4, 4];

export function GridColumns() {
  return (
    <Grid>
      {spans.map((span, index) => (
        <Col
          key={index}
          xs={span}
        >
          <Box className="rounded-md bg-primary-100 p-3">
            <Text>{`xs={${span}}`}</Text>
          </Box>
        </Col>
      ))}
    </Grid>
  );
}
