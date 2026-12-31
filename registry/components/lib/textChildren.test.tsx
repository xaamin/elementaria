import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/form';
import { Link } from '@/components/ui/link';

test.each([
  ['Badge', Badge],
  ['Label', Label],
  ['Link', Link],
])('%s shows several pieces of text as a single one', async (_, Component) => {
  const count = 3;

  await render(<Component>Total: {count}</Component>);

  expect(screen.getByText('Total: 3')).toBeOnTheScreen();
});
