import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Heading } from '@/components/ui/heading';
import type { HeadingProps } from '@/components/ui/heading';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test.each<[HeadingProps['size'], number]>([
  ['5xl', 1],
  ['4xl', 1],
  ['3xl', 1],
  ['2xl', 2],
  ['xl', 3],
  ['lg', 4],
  [undefined, 4],
  ['md', 5],
  ['sm', 6],
  ['xs', 6],
])('size %s renders a level %i heading', (size, level) => {
  render(<Heading size={size}>Facturas</Heading>);

  expect(screen.getByRole('heading', { name: 'Facturas', level })).toBeTruthy();
});
