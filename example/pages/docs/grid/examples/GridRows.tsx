import { Box } from '@/components/ui/box';
import { Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

export function GridRows() {
  return (
    <Grid>
      <Grid.Row>
        <Grid.Col md={8}>
          <Box className="rounded-md bg-primary-100 p-3">
            <Text>md=8</Text>
          </Box>
        </Grid.Col>
        <Grid.Col md={4}>
          <Box className="rounded-md bg-primary-100 p-3">
            <Text>md=4</Text>
          </Box>
        </Grid.Col>
      </Grid.Row>
      <Grid.Row>
        <Grid.Col md={6}>
          <Box className="rounded-md bg-success-100 p-3">
            <Text>md=6</Text>
          </Box>
        </Grid.Col>
        <Grid.Col md={6}>
          <Box className="rounded-md bg-success-100 p-3">
            <Text>md=6</Text>
          </Box>
        </Grid.Col>
      </Grid.Row>
    </Grid>
  );
}
