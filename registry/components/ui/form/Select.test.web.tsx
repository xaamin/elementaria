import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Select } from '@/components/ui/form';
import type { SelectOption, SelectProps } from '@/components/ui/form';

// The web bundle aliases react-native to react-native-web.
jest.mock('react-native', () => jest.requireActual('react-native-web'));

// react-native-svg's web build asks for the native asset registry.
jest.mock(
  '@react-native/assets-registry/registry',
  () => ({ getAssetByID: () => undefined }),
  { virtual: true },
);

const options: SelectOption[] = [
  { value: '01', label: 'Persona fisica' },
  { value: '02', label: 'Persona moral' },
];

test('the browser select shows the chosen option and reports chosen values', async () => {
  const onValueChange = jest.fn<NonNullable<SelectProps['onValueChange']>>();
  const user = userEvent.setup();

  const { rerender } = render(
    <OverlayProvider>
      <Select
        label="Regimen"
        placeholder="Elegir regimen"
        value="01"
        options={options}
        onValueChange={onValueChange}
      />
    </OverlayProvider>,
  );

  // On web the primitive renders a native select named by the label.
  const select = screen.getByRole<HTMLSelectElement>('combobox', {
    name: 'Regimen',
  });

  expect(screen.getByText('Regimen')).toBeTruthy();
  expect(select.value).toBe('01');
  expect(
    screen.getByRole<HTMLOptionElement>('option', { name: 'Persona fisica' })
      .selected,
  ).toBe(true);

  await user.selectOptions(select, 'Persona moral');

  expect(onValueChange).toHaveBeenCalledWith('02');

  rerender(
    <OverlayProvider>
      <Select
        label="Regimen"
        placeholder="Elegir regimen"
        value="02"
        options={options}
        onValueChange={onValueChange}
      />
    </OverlayProvider>,
  );

  expect(
    screen.getByRole<HTMLSelectElement>('combobox', { name: 'Regimen' }).value,
  ).toBe('02');
});

test('the placeholder is a disabled option while nothing is selected', async () => {
  render(
    <OverlayProvider>
      <Select
        label="Regimen"
        placeholder="Elegir regimen"
        options={options}
      />
    </OverlayProvider>,
  );

  const placeholder = screen.getByRole<HTMLOptionElement>('option', {
    name: 'Elegir regimen',
  });

  expect(placeholder.disabled).toBe(true);
  expect(placeholder.selected).toBe(true);
});

// Fields take their accessible name from `label`, also in the browser select,
// whose primitive would otherwise name it with the placeholder.
test('the browser select is named by its label', async () => {
  render(
    <OverlayProvider>
      <Select
        label="Regimen"
        placeholder="Elegir regimen"
        options={options}
      />
    </OverlayProvider>,
  );

  expect(screen.getByRole('combobox', { name: 'Regimen' })).toBeTruthy();
});
