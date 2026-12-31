import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';
import { Path } from 'react-native-svg';

import {
  AddIcon,
  CheckIcon,
  CloseIcon,
  createIcon,
  Icon,
  SearchIcon,
  TrashIcon,
  UIIcon,
} from '@/components/ui/icon';

// Icons are drawn as SVG without an accessible role of their own, so the
// tests count the rendered SVG roots.
const countSvgs = () => {
  return JSON.stringify(screen.toJSON()).split('"RNSVGSvgView"').length - 1;
};

test.each([
  ['AddIcon', AddIcon],
  ['CheckIcon', CheckIcon],
  ['CloseIcon', CloseIcon],
  ['SearchIcon', SearchIcon],
  ['TrashIcon', TrashIcon],
])('Icon draws the %s glyph', async (_name, glyph) => {
  await render(
    <Icon
      as={glyph}
      size="md"
    />,
  );

  expect(countSvgs()).toBe(1);
});

test('UIIcon draws the glyph given in as', async () => {
  await render(<UIIcon as={AddIcon} />);

  expect(countSvgs()).toBe(1);
});

test('createIcon builds a drawable icon from a path', async () => {
  const DotIcon = createIcon({
    viewBox: '0 0 24 24',
    path: <Path d="M12 12h.01" />,
  });

  await render(<Icon as={DotIcon} />);

  expect(countSvgs()).toBe(1);
});
