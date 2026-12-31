import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Divider } from '@/components/ui/divider';
import { HStack } from '@/components/ui/hstack';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test.each([
  [undefined, 'horizontal'],
  ['horizontal', 'horizontal'],
  ['vertical', 'vertical'],
])('orientation %s renders a %s separator', (orientation, expected) => {
  render(<Divider orientation={orientation} />);

  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe(
    expected,
  );
});

test('a horizontal divider inside a centered row is still a separator', () => {
  render(
    <HStack className="items-center">
      <Divider />
    </HStack>,
  );

  expect(screen.getByRole('separator').getAttribute('aria-orientation')).toBe(
    'horizontal',
  );
});
