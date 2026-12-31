import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';

import { Image } from '@/components/ui/image';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

test('images are exposed with the img role and their alt text', () => {
  render(
    <Image
      src="https://example.com/logo.png"
      alt="Logotipo"
    />,
  );

  // react-native-web names both its wrapper and the inner accessibility
  // image, so the name may be announced more than once.
  expect(screen.getAllByRole('img', { name: 'Logotipo' })).not.toHaveLength(0);
});
