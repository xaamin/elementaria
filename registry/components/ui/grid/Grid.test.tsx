import { expect, jest, test } from '@jest/globals';
import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { Col, Grid, Row } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';

// The native grid waits for its measured width before drawing children.
// Grids have no accessible role, so testID is the only way to target the
// layout event Testing Library cannot produce by itself.
const layout = { nativeEvent: { layout: { width: 360, height: 640 } } };

test('grid content appears once the grid is measured', async () => {
  await render(
    <Grid testID="grid">
      <Col>
        <Text>Columna</Text>
      </Col>
    </Grid>,
  );

  expect(screen.queryByText('Columna')).not.toBeOnTheScreen();

  await fireEvent(screen.getByTestId('grid'), 'layout', layout);

  expect(screen.getByText('Columna')).toBeOnTheScreen();
});

test('measured grids, rows and columns render their content', async () => {
  const onPress = jest.fn();
  const user = userEvent.setup();

  await render(
    <Grid
      gap={4}
      testID="grid"
    >
      <Row testID="datos">
        <Col md={6}>
          <Text>RFC</Text>
        </Col>
        <Col
          md={6}
          lg="lg:col-span-4"
        >
          <Text>Razón social</Text>
        </Col>
      </Row>
      <Grid.Row
        gap={0}
        testID="acciones"
      >
        <Grid.Col
          xs
          sm={12}
        >
          <Button onPress={onPress}>Guardar</Button>
        </Grid.Col>
      </Grid.Row>
    </Grid>,
  );

  await fireEvent(screen.getByTestId('grid'), 'layout', layout);
  await fireEvent(screen.getByTestId('datos'), 'layout', layout);
  await fireEvent(screen.getByTestId('acciones'), 'layout', layout);

  expect(screen.getByText('RFC')).toBeOnTheScreen();
  expect(screen.getByText('Razón social')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onPress).toHaveBeenCalledTimes(1);
});

test('out of range column sizes still render their content', async () => {
  const error = jest
    .spyOn(console, 'error')
    .mockImplementation(() => undefined);

  try {
    await render(
      <Grid testID="grid">
        <Col md={13}>
          <Text>Columna</Text>
        </Col>
      </Grid>,
    );

    await fireEvent(screen.getByTestId('grid'), 'layout', layout);

    expect(screen.getByText('Columna')).toBeOnTheScreen();
    expect(error).toHaveBeenCalledWith(
      'Col size must be between 1 and 12. Received: 13',
    );
  } finally {
    error.mockRestore();
  }
});

// Columns are sized from the measured width and the gap: with 360 px and a
// gap of 16 px (`gap-4`), half of the grid is (6 * (360 + 16)) / 12 - 16.
test.each([
  ['a consumer className keeps the gap prop', { gap: 4, className: 'mb-3' }],
  [
    'a consumer gap class wins over the gap prop',
    { gap: 1, className: 'gap-4' },
  ],
])('%s when sizing native columns', async (_, props) => {
  await render(
    <Grid
      {...props}
      testID="grid"
    >
      <Col xs={6}>
        <Text>Mitad</Text>
      </Col>
    </Grid>,
  );

  await fireEvent(screen.getByTestId('grid'), 'layout', layout);

  // The column has no role or text of its own; its width is observed on the
  // view that wraps the text.
  expect(screen.getByText('Mitad').parent).toHaveStyle({ width: 172 });
});

test('a row className keeps the gap prop when sizing native columns', async () => {
  await render(
    <Row
      gap={4}
      className="flex-1"
      testID="fila"
    >
      <Col xs={6}>
        <Text>Mitad</Text>
      </Col>
    </Row>,
  );

  await fireEvent(screen.getByTestId('fila'), 'layout', layout);

  expect(screen.getByText('Mitad').parent).toHaveStyle({ width: 172 });
});
