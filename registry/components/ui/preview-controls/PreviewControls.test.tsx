import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { PreviewControls } from '@/components/ui/preview-controls';

test('navigates between files within bounds and reports each index', async () => {
  const onIndexChange = jest.fn<(index: number) => void>();
  const user = userEvent.setup();

  await render(
    <PreviewControls
      title="factura.pdf"
      count={3}
      onIndexChange={onIndexChange}
    />,
  );

  expect(onIndexChange).toHaveBeenLastCalledWith(0);
  expect(screen.getByText('factura.pdf')).toBeOnTheScreen();
  expect(screen.getByText('1/3')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Next' }));
  await user.press(screen.getByRole('button', { name: 'Next' }));

  expect(screen.getByText('3/3')).toBeOnTheScreen();
  expect(onIndexChange).toHaveBeenLastCalledWith(2);
  expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();

  await user.press(screen.getByRole('button', { name: 'Next' }));

  expect(screen.getByText('3/3')).toBeOnTheScreen();
  expect(onIndexChange).toHaveBeenCalledTimes(3);

  await user.press(screen.getByRole('button', { name: 'Previous' }));

  expect(screen.getByText('2/3')).toBeOnTheScreen();
  expect(onIndexChange).toHaveBeenLastCalledWith(1);
});

test('hides the counter when requested', async () => {
  await render(
    <PreviewControls
      count={2}
      showCounter={false}
      onIndexChange={jest.fn()}
    />,
  );

  expect(screen.queryByText('1/2')).not.toBeOnTheScreen();
  expect(screen.getAllByRole('button')).toHaveLength(2);
});

test('a single file shows only its title without navigation', async () => {
  await render(
    <PreviewControls
      title="factura.pdf"
      count={1}
      onIndexChange={jest.fn()}
    />,
  );

  expect(screen.getByText('factura.pdf')).toBeOnTheScreen();
  expect(screen.queryByText('1/1')).not.toBeOnTheScreen();
  expect(screen.queryByRole('button')).not.toBeOnTheScreen();
});

test('a single untitled file renders nothing', async () => {
  const onIndexChange = jest.fn<(index: number) => void>();

  await render(
    <PreviewControls
      count={1}
      onIndexChange={onIndexChange}
    />,
  );

  expect(screen.toJSON()).toBeNull();
  expect(onIndexChange).toHaveBeenCalledWith(0);
});
