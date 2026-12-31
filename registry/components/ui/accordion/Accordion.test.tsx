import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';

import { Accordion, type AccordionProps } from '@/components/ui/accordion';
import { Text } from '@/components/ui/text';

function Sections(props: Omit<AccordionProps, 'children'>) {
  return (
    <Accordion {...props}>
      <Accordion.Item value="first">
        <Accordion.Header>
          <Accordion.Trigger>Primera seccion</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Contenido primero</Text>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Divider />
      <Accordion.Item value="second">
        <Accordion.Header>
          <Accordion.Trigger>
            <Accordion.Title>Segunda seccion</Accordion.Title>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content>
          <Text>Contenido segundo</Text>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}

test('sections start collapsed and a trigger expands and collapses its content', async () => {
  const user = userEvent.setup();

  await render(<Sections />);

  const first = screen.getByRole('button', { name: 'Primera seccion' });

  await waitFor(() =>
    expect(
      screen.getByText('Contenido primero', { includeHiddenElements: true }),
    ).not.toBeVisible(),
  );
  await waitFor(() =>
    expect(
      screen.getByText('Contenido segundo', { includeHiddenElements: true }),
    ).not.toBeVisible(),
  );
  expect(first).toBeCollapsed();

  await user.press(first);

  await waitFor(() =>
    expect(screen.getByText('Contenido primero')).toBeVisible(),
  );
  expect(first).toBeExpanded();

  await user.press(first);

  await waitFor(() =>
    expect(
      screen.getByText('Contenido primero', { includeHiddenElements: true }),
    ).not.toBeVisible(),
  );
  expect(first).toBeCollapsed();
});

test('single type keeps only the last opened section expanded', async () => {
  const onValueChange = jest.fn<(value: string[]) => void>();
  const user = userEvent.setup();

  await render(<Sections onValueChange={onValueChange} />);

  await user.press(screen.getByRole('button', { name: 'Primera seccion' }));
  await user.press(screen.getByRole('button', { name: 'Segunda seccion' }));

  await waitFor(() =>
    expect(
      screen.getByText('Contenido primero', { includeHiddenElements: true }),
    ).not.toBeVisible(),
  );
  await waitFor(() =>
    expect(screen.getByText('Contenido segundo')).toBeVisible(),
  );
  expect(
    screen.getByRole('button', { name: 'Primera seccion' }),
  ).toBeCollapsed();
  expect(
    screen.getByRole('button', { name: 'Segunda seccion' }),
  ).toBeExpanded();
  expect(onValueChange).toHaveBeenNthCalledWith(1, ['first']);
  expect(onValueChange).toHaveBeenLastCalledWith(['second']);
});

test('multiple type keeps every opened section expanded', async () => {
  const onValueChange = jest.fn<(value: string[]) => void>();
  const user = userEvent.setup();

  await render(
    <Sections
      type="multiple"
      onValueChange={onValueChange}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Primera seccion' }));
  await user.press(screen.getByRole('button', { name: 'Segunda seccion' }));

  await waitFor(() =>
    expect(screen.getByText('Contenido primero')).toBeVisible(),
  );
  await waitFor(() =>
    expect(screen.getByText('Contenido segundo')).toBeVisible(),
  );
  expect(
    screen.getByRole('button', { name: 'Primera seccion' }),
  ).toBeExpanded();
  expect(onValueChange).toHaveBeenLastCalledWith(['first', 'second']);
});

test('default value opens its sections on mount', async () => {
  await render(
    <Sections
      type="multiple"
      defaultValue={['first', 'second']}
    />,
  );

  await waitFor(() =>
    expect(screen.getByText('Contenido primero')).toBeVisible(),
  );
  await waitFor(() =>
    expect(screen.getByText('Contenido segundo')).toBeVisible(),
  );
});

test('a non collapsible single accordion keeps the open section expanded', async () => {
  const user = userEvent.setup();

  await render(
    <Sections
      isCollapsible={false}
      defaultValue={['first']}
    />,
  );

  await user.press(screen.getByRole('button', { name: 'Primera seccion' }));

  expect(
    screen.getByRole('button', { name: 'Primera seccion' }),
  ).toBeExpanded();

  await waitFor(() =>
    expect(screen.getByText('Contenido primero')).toBeVisible(),
  );
});

test('a disabled accordion does not expand its sections', async () => {
  const user = userEvent.setup();

  await render(<Sections isDisabled />);

  await user.press(screen.getByRole('button', { name: 'Primera seccion' }));

  expect(
    screen.getByRole('button', { name: 'Primera seccion' }),
  ).toBeCollapsed();

  await waitFor(() =>
    expect(
      screen.getByText('Contenido primero', { includeHiddenElements: true }),
    ).not.toBeVisible(),
  );
});
