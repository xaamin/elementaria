import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import {
  act,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';

import { Dropdown } from '@/components/ui/dropdown';

test('the toggle opens the menu and choosing an item runs it and closes the menu', async () => {
  const onEdit = jest.fn();
  const onDelete = jest.fn();
  const onOpen = jest.fn();
  const onClose = jest.fn();
  const user = userEvent.setup();

  await render(
    <Dropdown
      onOpen={onOpen}
      onClose={onClose}
    >
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item onPress={onEdit}>Editar</Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item onPress={onDelete}>Eliminar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Editar')).not.toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Acciones' }));

  expect(await screen.findByText('Editar')).toBeOnTheScreen();
  expect(screen.getByText('Eliminar')).toBeOnTheScreen();
  expect(onOpen).toHaveBeenCalledTimes(1);

  await user.press(screen.getByText('Editar'));

  expect(onEdit).toHaveBeenCalledTimes(1);
  expect(onDelete).not.toHaveBeenCalled();
  expect(onClose).toHaveBeenCalledTimes(1);
  await waitFor(() =>
    expect(screen.queryByText('Editar')).not.toBeOnTheScreen(),
  );
});

test('an item with closeOnSelect false keeps the menu open', async () => {
  const onArchive = jest.fn();
  const user = userEvent.setup();

  await render(
    <Dropdown>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item
          closeOnSelect={false}
          onPress={onArchive}
        >
          Archivar
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Acciones' }));
  await user.press(await screen.findByText('Archivar'));
  await user.press(screen.getByText('Archivar'));
  // Closing menus leave the screen in about 50 ms; give them time to do so.
  await act(() => new Promise((resolve) => setTimeout(resolve, 300)));

  expect(onArchive).toHaveBeenCalledTimes(2);
  expect(screen.getByText('Archivar')).toBeOnTheScreen();
});

test('a disabled item cannot be chosen', async () => {
  const onDelete = jest.fn();
  const user = userEvent.setup();

  await render(
    <Dropdown>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item
          disabled
          onPress={onDelete}
        >
          Eliminar
        </Dropdown.Item>
        <Dropdown.Item>Editar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Acciones' }));
  await user.press(await screen.findByText('Eliminar'));
  await act(() => new Promise((resolve) => setTimeout(resolve, 300)));

  expect(onDelete).not.toHaveBeenCalled();
  expect(screen.getByText('Eliminar')).toBeOnTheScreen();
});

test('a toggle inside the first element opens the menu', async () => {
  const onEdit = jest.fn();
  const user = userEvent.setup();

  await render(
    <Dropdown>
      <>
        <Dropdown.Toggle>Mas</Dropdown.Toggle>
      </>
      <Dropdown.Menu>
        <Dropdown.Item onPress={onEdit}>Editar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Mas' }));
  await user.press(await screen.findByText('Editar'));

  expect(onEdit).toHaveBeenCalledTimes(1);
});

test('the show prop opens and closes the menu from outside', async () => {
  await render(
    <Dropdown show>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item>Editar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  expect(await screen.findByText('Editar')).toBeOnTheScreen();

  await screen.rerender(
    <Dropdown show={false}>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item>Editar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
  );

  await waitFor(() =>
    expect(screen.queryByText('Editar')).not.toBeOnTheScreen(),
  );
});
