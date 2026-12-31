import { Box } from '@/components/ui/box';
import { Col, Grid } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const gaps = [1, 4];

const items = ['1', '2', '3'];

export function GridGap() {
  return (
    <VStack className="w-full gap-6">
      {gaps.map((gap) => (
        <VStack
          key={gap}
          className="gap-2"
        >
          <Text size="sm">{`gap={${gap}}`}</Text>
          <Grid gap={gap}>
            {items.map((item) => (
              <Col
                key={item}
                xs={4}
              >
                <Box className="rounded-md bg-primary-100 p-3">
                  <Text>{item}</Text>
                </Box>
              </Col>
            ))}
          </Grid>
        </VStack>
      ))}
    </VStack>
  );
}
