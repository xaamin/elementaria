import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Heading } from '@/components/ui/heading';

test.each(['5xl', '3xl', '2xl', 'xl', 'lg', 'md', 'sm', 'xs', undefined])(
  'size %s renders an accessible header',
  async (size) => {
    await render(<Heading size={size}>Facturas</Heading>);

    expect(screen.getByRole('header', { name: 'Facturas' })).toBeOnTheScreen();
  },
);
