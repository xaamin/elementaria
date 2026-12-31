import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Image } from '@/components/ui/image';

test('string sources render an image named by alt', async () => {
  await render(
    <Image
      src="https://example.com/logo.png"
      alt="Logotipo"
    />,
  );

  expect(screen.getByLabelText('Logotipo')).toBeOnTheScreen();
});

// Type gap: React Native's Image already declares `src?: string`, so the
// intersection in ImageProps collapses `src` to string even though the
// runtime accepts object and required sources. The casts keep the runtime
// contract under test until the public type is fixed.
test('object and required sources render an image named by alt', async () => {
  const remote: unknown = { uri: 'https://example.com/logo.png' };
  const local: unknown = 1;

  await render(
    <Image
      src={remote as string}
      alt="Logotipo"
      size="sm"
    />,
  );

  expect(screen.getByLabelText('Logotipo')).toBeOnTheScreen();

  await screen.rerender(
    <Image
      src={local as string}
      alt="Recurso local"
      size="none"
    />,
  );

  expect(screen.getByLabelText('Recurso local')).toBeOnTheScreen();
});
