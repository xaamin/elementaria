import { expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react-native';

import { Avatar } from '@/components/ui/avatar';

test.each([
  ['Ana López', 'AL'],
  ['maría   de la luz', 'MD'],
  ['Pedro', 'P'],
])('fallback text %j shows the initials %j', async (text, initials) => {
  await render(
    <Avatar
      text={text}
      size="sm"
    />,
  );

  expect(screen.getByText(initials)).toBeOnTheScreen();
  expect(screen.queryByText(text)).not.toBeOnTheScreen();
});

test('without text nor image the avatar shows no fallback', async () => {
  await render(<Avatar />);

  expect(screen.queryByText(/./)).not.toBeOnTheScreen();
});

test('compound members render a labelled image, initials and children', async () => {
  await render(
    <Avatar badge="green">
      <Avatar.Image
        source={{ uri: 'https://example.com/ana.png' }}
        alt="Foto de Ana"
      />
      <Avatar.Text>Ana López</Avatar.Text>
      <Avatar.Badge />
    </Avatar>,
  );

  expect(screen.getByLabelText('Foto de Ana')).toBeOnTheScreen();
  expect(screen.getByText('AL')).toBeOnTheScreen();
});

test('the image and the fallback initials are both rendered', async () => {
  await render(
    <Avatar text="Ana López">
      <Avatar.Image
        source={{ uri: 'https://example.com/ana.png' }}
        alt="Foto de Ana"
      />
    </Avatar>,
  );

  expect(screen.getByLabelText('Foto de Ana')).toBeOnTheScreen();
  expect(screen.getByText('AL')).toBeOnTheScreen();
});

test('src images are named by the avatar alt', async () => {
  await render(
    <Avatar
      src="https://example.com/ana.png"
      alt="Ana López"
    />,
  );

  expect(screen.getByLabelText('Ana López')).toBeOnTheScreen();
});
