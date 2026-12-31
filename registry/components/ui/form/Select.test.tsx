import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { expect, jest, test } from '@jest/globals';
import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/form';
import type { SelectOption, SelectProps } from '@/components/ui/form';
import { VStack } from '@/components/ui/vstack';
import { useValidator } from '@/hooks/useValidator';

const options: SelectOption[] = [
  { value: '01', label: 'Persona fisica' },
  { value: '02', label: 'Persona moral' },
  { value: '03', label: 'Extranjero', disabled: true },
];

type RegimeValues = {
  regimen: string;
};

const regimeRules = {
  regimen: ['required'],
};

const RegimeForm = ({ onSave }: { onSave: (values: RegimeValues) => void }) => {
  const { bind, handleSubmit } = useValidator<RegimeValues>(regimeRules, {
    regimen: '',
  });

  return (
    <VStack>
      <Select
        label="Regimen"
        placeholder="Elegir regimen"
        options={options}
        {...bind('regimen', { type: 'select' })}
      />
      <Button onPress={handleSubmit(onSave)}>Guardar</Button>
    </VStack>
  );
};

test('the label names the trigger and the placeholder shows while nothing is selected', async () => {
  await render(
    <Select
      label="Regimen"
      placeholder="Elegir regimen"
      options={options}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.getByText('Regimen')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Regimen' })).toBeOnTheScreen();
  expect(
    screen.getByPlaceholderText('Elegir regimen', {
      includeHiddenElements: true,
    }),
  ).toHaveDisplayValue('');
});

test('without a label the placeholder names the trigger', async () => {
  await render(
    <Select
      placeholder="Elegir regimen"
      options={options}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  expect(
    screen.getByRole('button', { name: 'Elegir regimen' }),
  ).toBeOnTheScreen();
});

test('the selected option label is shown and follows the value on rerender', async () => {
  await render(
    <Select
      label="Regimen"
      value="01"
      options={options}
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  expect(
    screen.getByRole('button', { name: 'Regimen' }),
  ).toHaveAccessibilityValue({ text: 'Persona fisica' });
  expect(
    screen.getByDisplayValue('Persona fisica', { includeHiddenElements: true }),
  ).toBeOnTheScreen();

  await screen.rerender(
    <Select
      label="Regimen"
      value="02"
      options={options}
    />,
  );

  expect(
    screen.getByRole('button', { name: 'Regimen' }),
  ).toHaveAccessibilityValue({ text: 'Persona moral' });

  // Values are matched strictly: a value without an option shows nothing.
  await screen.rerender(
    <Select
      label="Regimen"
      value="1"
      options={options}
    />,
  );

  expect(
    screen.getByRole('button', { name: 'Regimen' }),
  ).not.toHaveAccessibilityValue({ text: 'Persona fisica' });
  expect(
    screen.queryByDisplayValue('Persona fisica', {
      includeHiddenElements: true,
    }),
  ).toBeNull();
});

test('opening the select lists its options and choosing one reports its value', async () => {
  const onValueChange = jest.fn<NonNullable<SelectProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <Select
      label="Regimen"
      placeholder="Elegir regimen"
      options={options}
      onValueChange={onValueChange}
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Persona moral')).toBeNull();

  await user.press(screen.getByRole('button', { name: 'Regimen' }));

  // Select options are actionsheet items without an accessible role.
  expect(await screen.findByText('Persona fisica')).toBeOnTheScreen();
  expect(screen.getByText('Extranjero')).toBeOnTheScreen();

  await user.press(screen.getByText('Persona moral'));

  expect(onValueChange).toHaveBeenCalledTimes(1);
  expect(onValueChange).toHaveBeenCalledWith('02');
});

test('onChange replaces onValueChange', async () => {
  const onChange = jest.fn<NonNullable<SelectProps['onChange']>>();
  const onValueChange = jest.fn<NonNullable<SelectProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <Select
      label="Regimen"
      options={options}
      onChange={onChange}
      onValueChange={onValueChange}
    />,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Regimen' }));
  await user.press(await screen.findByText('Persona fisica'));

  expect(onChange).toHaveBeenCalledWith('01');
  expect(onValueChange).not.toHaveBeenCalled();
});

test('disabled options cannot be chosen', async () => {
  const onValueChange = jest.fn<NonNullable<SelectProps['onValueChange']>>();
  const user = userEvent.setup();

  await render(
    <Select
      label="Regimen"
      options={options}
      onValueChange={onValueChange}
    />,
    { wrapper: OverlayProvider },
  );

  await user.press(screen.getByRole('button', { name: 'Regimen' }));
  await user.press(await screen.findByText('Extranjero'));

  expect(onValueChange).not.toHaveBeenCalled();
});

test('errors are shown only once the field is dirty', async () => {
  await render(
    <Select
      label="Regimen"
      options={options}
      error="Elige un regimen"
    />,
    { wrapper: OverlayProvider },
  );

  expect(screen.queryByText('Elige un regimen')).toBeNull();

  await screen.rerender(
    <Select
      label="Regimen"
      options={options}
      error="Elige un regimen"
      isFieldDirty
    />,
  );

  expect(
    screen.getByRole('alert', { name: 'Elige un regimen' }),
  ).toBeOnTheScreen();
});

test('a validator-bound select shows its error after submit and clears it once chosen', async () => {
  const onSave = jest.fn<(values: RegimeValues) => void>();
  const user = userEvent.setup();

  await render(<RegimeForm onSave={onSave} />, { wrapper: OverlayProvider });

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSave).not.toHaveBeenCalled();
  expect(screen.getByRole('alert')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Regimen' }));
  await user.press(await screen.findByText('Persona moral'));

  expect(screen.queryByRole('alert')).toBeNull();
  expect(
    screen.getByRole('button', { name: 'Regimen' }),
  ).toHaveAccessibilityValue({ text: 'Persona moral' });

  await user.press(screen.getByRole('button', { name: 'Guardar' }));

  expect(onSave).toHaveBeenCalledWith({ regimen: '02' });
});

test('a disabled select does not open', async () => {
  const user = userEvent.setup();

  await render(
    <Select
      label="Regimen"
      options={options}
      isDisabled
    />,
    {
      wrapper: OverlayProvider,
    },
  );

  const trigger = screen.getByRole('button', { name: 'Regimen' });

  expect(trigger).toBeDisabled();

  await user.press(trigger);

  expect(screen.queryByText('Persona fisica')).toBeNull();
});
