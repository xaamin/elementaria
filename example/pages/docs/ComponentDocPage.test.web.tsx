import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { beforeEach, expect, jest, test } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';

import { UIThemeProvider } from '@/components/ui/theme';

import { ComponentDocPage } from './ComponentDocPage';
import { docs } from './registry';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

const mockRoute = {
  params: { component: 'button' } as { component: string },
  push: jest.fn(),
};

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => mockRoute.params,
  useRouter: () => ({ push: mockRoute.push }),
  // Router links need a navigation container; a plain anchor is enough here.
  Link: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

beforeEach(() => {
  mockRoute.params = { component: 'button' };
  mockRoute.push.mockClear();
});

test('actualiza la vista previa y el fragmento cuando cambian las props del playground', async () => {
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <ComponentDocPage />
    </OverlayProvider>,
  );

  expect(
    screen.getByRole('heading', { name: 'Button', level: 1 }),
  ).toBeTruthy();

  const code = screen.getByLabelText('codigo de Button');

  expect(code.textContent).toContain('>Guardar</Button>');
  expect(code.textContent).not.toContain('outline');

  const controls = screen.getByRole('group', { name: 'Controles de Button' });

  await user.click(within(controls).getByRole('switch', { name: 'outline' }));

  const children = within(controls).getByRole('textbox', { name: 'children' });

  await user.clear(children);
  await user.type(children, 'Enviar');

  expect(screen.getByRole('button', { name: 'Enviar' })).toBeTruthy();
  expect(code.textContent).toContain('outline');
  expect(code.textContent).toContain('Enviar');
  expect(code.textContent).not.toContain('Guardar');
});

test('documenta las props y lo que da cada plataforma', () => {
  render(
    <OverlayProvider>
      <ComponentDocPage />
    </OverlayProvider>,
  );

  const props = within(
    screen.getByRole('group', { name: 'Props de Button' }),
  ).getByRole('table');

  const variant = within(props)
    .getAllByRole('row')
    .find((row) => row.textContent?.startsWith('variant'));

  expect(variant?.textContent).toContain("'primary'");
  expect(within(props).getByText('requerida')).toBeTruthy();

  const platforms = within(
    screen.getByRole('group', { name: 'Salida de Button por plataforma' }),
  ).getByRole('table');

  expect(within(platforms).getByText('<button type="button" />')).toBeTruthy();
  expect(within(platforms).getByText('<Pressable />')).toBeTruthy();
});

test('muestra el código de un ejemplo cuando se pide', async () => {
  const user = userEvent.setup();

  render(
    <OverlayProvider>
      <ComponentDocPage />
    </OverlayProvider>,
  );

  expect(screen.queryByLabelText('codigo de Con icono')).toBeNull();

  await user.click(
    screen.getByRole('button', { name: 'Ver codigo de Con icono' }),
  );

  expect(screen.getByLabelText('codigo de Con icono').textContent).toContain(
    '<Button.Icon as={AddIcon} />',
  );
});

test('ofrece los componentes documentados para un slug desconocido', async () => {
  const user = userEvent.setup();

  mockRoute.params = { component: 'unknown' };

  render(
    <OverlayProvider>
      <ComponentDocPage />
    </OverlayProvider>,
  );

  await user.click(
    screen.getByRole('button', { name: 'Ver componentes documentados' }),
  );

  expect(mockRoute.push).toHaveBeenCalledWith('/docs');
});

test.each(
  docs.map(({ slug, name, examples: [example] }) => [
    slug,
    name,
    example.title,
  ]),
)(
  'muestra la documentación de %s con sus ejemplos y props',
  async (slug, name, example) => {
    const user = userEvent.setup();

    mockRoute.params = { component: slug };

    render(
      <UIThemeProvider>
        <ComponentDocPage />
      </UIThemeProvider>,
    );

    expect(screen.getByRole('heading', { name, level: 1 })).toBeTruthy();
    expect(
      screen.getByRole('group', { name: `Salida de ${name} por plataforma` }),
    ).toBeTruthy();

    await user.click(
      screen.getByRole('button', { name: `Ver codigo de ${example}` }),
    );

    expect(screen.getByLabelText(`codigo de ${example}`).textContent).toContain(
      'export function',
    );
  },
);
