import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Col, Grid, Row } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('web grids render their content without waiting for a measurement', () => {
  render(
    <Grid>
      <Row>
        <Col md={6}>
          <Text>RFC</Text>
        </Col>
        <Col md={6}>
          <Text>Razón social</Text>
        </Col>
      </Row>
    </Grid>,
  );

  expect(screen.getByText('RFC')).toBeTruthy();
  expect(screen.getByText('Razón social')).toBeTruthy();
});
