import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Badge } from '@/components/ui/badge';
import type { BadgeProps } from '@/components/ui/badge';
import { CheckIcon } from '@/components/ui/icon';

test.each<Omit<BadgeProps, 'children'>>([
  {},
  { variant: 'primary' },
  { variant: 'secondary' },
  { variant: 'success' },
  { variant: 'danger' },
  { variant: 'warning' },
  { variant: 'info' },
  { variant: 'light' },
  { variant: 'dark' },
  { variant: 'neutral' },
  { outline: true, pill: true, size: 'lg' },
])('string children render as the badge text: %j', async (props) => {
  await render(<Badge {...props}>Timbrada</Badge>);

  expect(screen.getByText('Timbrada')).toBeOnTheScreen();
});

test('compound text and icon members render together', async () => {
  await render(
    <Badge variant="success">
      <Badge.Icon as={CheckIcon} />
      <Badge.Text>Pagada</Badge.Text>
    </Badge>,
  );

  const text = screen.getByText('Pagada');
  // Icons are drawn as SVG without an accessible role of their own.
  const icons = JSON.stringify(screen.toJSON()).split('"RNSVGSvgView"');

  expect(text).toBeOnTheScreen();
  expect(icons).toHaveLength(2);
});

// The size scale is applied with classes, which Jest does not turn into
// styles; these cases check that every size keeps text and icon visible.
test.each(['sm', 'md', 'lg'])(
  'size %s renders its text and icon',
  async (size) => {
    await render(
      <Badge size={size}>
        <Badge.Icon as={CheckIcon} />
        <Badge.Text>Pagada</Badge.Text>
      </Badge>,
    );

    const icons = JSON.stringify(screen.toJSON()).split('"RNSVGSvgView"');

    expect(screen.getByText('Pagada')).toBeOnTheScreen();
    expect(icons).toHaveLength(2);
  },
);
