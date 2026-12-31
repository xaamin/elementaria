import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Confirm } from '@/components/ui/confirm';
import { Dropdown } from '@/components/ui/dropdown';
import { Text } from '@/components/ui/text';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

// The package entry is ESM-only and Jest does not transform it; its CommonJS
// build keeps the real animation components.
jest.mock('@legendapp/motion', () =>
  jest.requireActual(
    '../../../node_modules/@legendapp/motion/lib/commonjs/index.js',
  ),
);

// jsdom does not implement CSS.escape, which React Aria uses to focus items.
if (typeof globalThis.CSS === 'undefined') {
  Object.defineProperty(globalThis, 'CSS', {
    configurable: true,
    value: { escape: (value: string) => value.replace(/["\\]/g, '\\$&') },
  });
}

/** z-index of the outermost layer that stacks the element in the page. */
function stackLevel(element: Element) {
  let level = 0;

  for (let node: Element | null = element; node; node = node.parentElement) {
    const zIndex = Number.parseInt(getComputedStyle(node).zIndex, 10);

    if (!Number.isNaN(zIndex) && zIndex !== 0) {
      level = zIndex;
    }
  }

  return level;
}

function MenuWithDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Dropdown>
        <Dropdown.Toggle accessibilityLabel="Acciones">
          Acciones
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item
            closeOnSelect={false}
            onPress={() => setIsOpen(true)}
          >
            Archivar
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Confirm
        isOpen={isOpen}
        title="Archivar documento"
        onCancel={() => setIsOpen(false)}
        onConfirm={() => setIsOpen(false)}
      >
        <Dropdown>
          <Dropdown.Toggle accessibilityLabel="Destino">
            Destino
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item>Historico</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Confirm>
    </>
  );
}

test('menus stack below dialogs, and above the dialog that contains them', async () => {
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <MenuWithDialog />
    </OverlayProvider>,
  );

  await user.click(screen.getByRole('button', { name: 'Acciones' }));
  await user.click(await screen.findByText('Archivar'));

  const dialogTitle = await screen.findByText('Archivar documento');

  expect(stackLevel(screen.getByText('Archivar'))).toBeLessThan(
    stackLevel(dialogTitle),
  );

  await user.click(screen.getByRole('button', { name: 'Destino' }));

  expect(stackLevel(await screen.findByText('Historico'))).toBeGreaterThan(
    stackLevel(dialogTitle),
  );
});

test('choosing a menu item runs it and closes the menu, unless the item is disabled', async () => {
  const onEdit = jest.fn();
  const onDelete = jest.fn();
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <Dropdown>
        <Dropdown.Toggle accessibilityLabel="Acciones">
          Acciones
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item
            disabled
            onPress={onDelete}
          >
            Eliminar
          </Dropdown.Item>
          <Dropdown.Item onPress={onEdit}>Editar</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </OverlayProvider>,
  );

  await user.click(screen.getByRole('button', { name: 'Acciones' }));
  await user.click(await screen.findByText('Eliminar'));

  expect(onDelete).not.toHaveBeenCalled();
  expect(screen.getByText('Eliminar')).toBeTruthy();

  await user.click(screen.getByText('Editar'));

  expect(onEdit).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(screen.queryByText('Editar')).toBeNull());
});

/**
 * Edge of the trigger the positioned menu is offset from (5px): `top` when it
 * opens below, `bottom` above, `right` to the left and `left` to the right.
 */
function menuOffset(
  item: HTMLElement,
  side: 'top' | 'bottom' | 'left' | 'right',
) {
  return item.closest<HTMLElement>('[style*="position: absolute"]')?.style[
    side
  ];
}

test.each([
  ['the default placement opens below', {}, 'top'],
  ['placement="top" opens above', { placement: 'top' }, 'bottom'],
  ['placement="left" opens to the left', { placement: 'left' }, 'right'],
  ['placement="right" opens to the right', { placement: 'right' }, 'left'],
] as const)('%s', async (_, props, offset) => {
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <Dropdown {...props}>
        <Dropdown.Toggle accessibilityLabel="Acciones">
          Acciones
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item>Editar</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </OverlayProvider>,
  );

  await user.click(screen.getByRole('button', { name: 'Acciones' }));

  expect(menuOffset(await screen.findByText('Editar'), offset)).toBe('5px');
});

function ActionsMenu({
  focusFirstItemOnShow,
  deleteDisabled = true,
}: {
  focusFirstItemOnShow?: boolean | 'keyboard';
  deleteDisabled?: boolean;
}) {
  return (
    <OverlayProvider>
      <Dropdown focusFirstItemOnShow={focusFirstItemOnShow}>
        <Dropdown.Toggle accessibilityLabel="Acciones">
          Acciones
        </Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item disabled={deleteDisabled}>Eliminar</Dropdown.Item>
          <Dropdown.Item>Editar</Dropdown.Item>
          <Dropdown.Item>Clonar</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </OverlayProvider>
  );
}

test('by default only the keyboard moves the focus to the first enabled item', async () => {
  const user = userEvent.setup();

  render(<ActionsMenu />);

  await user.click(screen.getByRole('button', { name: 'Acciones' }));

  const list = await screen.findByRole('list');

  await waitFor(() => expect(document.activeElement).toBe(list));

  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('list')).toBeNull());

  screen.getByRole('button', { name: 'Acciones' }).focus();
  await user.keyboard('{ArrowDown}');

  const edit = await screen.findByRole('menuitem', { name: 'Editar' });

  await waitFor(() => expect(document.activeElement).toBe(edit));

  await user.keyboard('{ArrowDown}');

  expect(document.activeElement).toBe(
    screen.getByRole('menuitem', { name: 'Clonar' }),
  );
});

test('focusFirstItemOnShow focuses the first enabled item when the menu is clicked open', async () => {
  const user = userEvent.setup();

  render(<ActionsMenu focusFirstItemOnShow />);

  await user.click(screen.getByRole('button', { name: 'Acciones' }));

  const edit = await screen.findByRole('menuitem', { name: 'Editar' });

  await waitFor(() => expect(document.activeElement).toBe(edit));
});

test('focusFirstItemOnShow false keeps the focus on the menu and the arrows start from its first item', async () => {
  const user = userEvent.setup();

  render(
    <ActionsMenu
      focusFirstItemOnShow={false}
      deleteDisabled={false}
    />,
  );

  screen.getByRole('button', { name: 'Acciones' }).focus();
  await user.keyboard('{ArrowDown}');

  const list = await screen.findByRole('list');

  await waitFor(() => expect(document.activeElement).toBe(list));

  await user.keyboard('{ArrowDown}');

  expect(document.activeElement).toBe(
    screen.getByRole('menuitem', { name: 'Eliminar' }),
  );
});

const MenuOption = ({ label }: { label: string }) => <Text>{label}</Text>;

test('items with nested content are named after their text, without warnings', async () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
  const user = userEvent.setup();
  const count = 3;

  render(
    <Dropdown>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item>Borrar {count} filas</Dropdown.Item>
        <Dropdown.Item>
          <MenuOption label="Configuracion" />
        </Dropdown.Item>
        <Dropdown.Item>
          <>
            <Text>Ana</Text>
            {false}
            <Text>Admin</Text>
          </>
        </Dropdown.Item>
        <Dropdown.Item textValue="Ayuda">
          <Text>?</Text>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>,
    { wrapper: OverlayProvider },
  );

  await user.click(screen.getByRole('button', { name: 'Acciones' }));

  for (const name of [
    'Borrar 3 filas',
    'Configuracion',
    'Ana Admin',
    'Ayuda',
  ]) {
    expect(await screen.findByRole('menuitem', { name })).toBeTruthy();
  }

  expect(screen.getByText('Borrar 3 filas')).toBeTruthy();
  expect(warn).not.toHaveBeenCalledWith(expect.stringContaining('textValue'));

  warn.mockRestore();
});
