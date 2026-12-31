import { expect, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react-native';

import { useValidator } from './useValidator';

type Values = { first: string; second: string };
const rules = { first: ['required', 'min:3'], second: ['required'] };

async function mount(config?: Parameters<typeof useValidator<Values>>[3]) {
  const { result } = await renderHook(() => {
    const { bind, handleSubmit, reset, set, handleOnBlur } =
      useValidator<Values>(rules, {}, undefined, config);

    return { bind, handleSubmit, reset, set, handleOnBlur };
  });

  return () => result.current;
}

test('los enlaces por omisión ocultan los errores hasta salir del campo, incluido un campo vacío sin tocar', async () => {
  const current = await mount();

  expect(current().bind('first').error).toBeUndefined();
  await act(() => current().bind('first').onChangeText('a'));
  expect(current().bind('first').error).toBeUndefined();

  await act(() => current().bind('first').onBlur());
  expect(current().bind('first').error).toBeTruthy();
  expect(current().bind('second').error).toBeUndefined();

  await act(() => current().bind('first').onChangeText('valid'));
  expect(current().bind('first').error).toBe(false);
  await act(() => current().bind('first').onChangeText('a'));
  expect(current().bind('first').error).toBeTruthy();

  await act(() => current().bind('second').onBlur());
  expect(current().bind('second').error).toBeTruthy();
  expect(current().bind('second').isFieldDirty).toBe(true);
});

test('enviar muestra todos los errores y reset o set reinician el ciclo de salida del campo', async () => {
  const current = await mount();
  const submitted: Values[] = [];

  await act(() =>
    current().handleSubmit((values) => {
      submitted.push(values);
    })(),
  );
  expect(submitted.length).toBe(0);
  expect(current().bind('first').error).toBeTruthy();
  expect(current().bind('second').error).toBeTruthy();

  await act(() => current().bind('first').onChangeText('valid'));
  await act(() => current().bind('second').onChangeText('valid'));
  expect(current().bind('first').error).toBe(false);
  expect(current().bind('second').error).toBe(false);
  await act(() =>
    current().handleSubmit((values) => {
      submitted.push(values);
    })(),
  );
  expect(submitted).toStrictEqual([{ first: 'valid', second: 'valid' }]);

  for (const reset of [
    () => current().reset(),
    () => current().set({ first: 'a' }),
  ]) {
    await act(reset);
    await act(() => current().bind('first').onChangeText('a'));
    expect(current().bind('first').error).toBeUndefined();
    expect(current().bind('second').error).toBeUndefined();
    await act(() => current().bind('first').onBlur());
    expect(current().bind('first').error).toBeTruthy();
  }
});

test('cerrar un select valida el campo elegido y conserva los valores con ceros a la izquierda', async () => {
  const current = await mount();

  await act(() => current().bind('second', { type: 'select' }).onClose());
  expect(current().bind('second', { type: 'select' }).error).toBeTruthy();
  expect(current().bind('first').error).toBeUndefined();

  await act(() =>
    current().bind('second', { type: 'select' }).onValueChange('01'),
  );
  expect(current().bind('second', { type: 'select' }).error).toBe(false);
  expect(current().bind('second', { type: 'select' }).value).toBe('01');
});

test('la validación explícita al cambiar y la salida del campo deshabilitada conservan su comportamiento configurado', async () => {
  const immediate = await mount({ onInputChangeValidation: true });

  await act(() => immediate().bind('first').onChangeText('a'));
  expect(immediate().bind('first').error).toBeTruthy();
  await act(() => immediate().bind('first').onChangeText('valid'));
  expect(immediate().bind('first').error).toBe(false);

  const noBlur = await mount({ onBlurValidation: false });
  let blurred = false;

  await act(() =>
    noBlur().handleOnBlur(() => {
      blurred = true;
    }),
  );
  expect(blurred).toBe(true);
  expect(noBlur().bind('first').isFieldDirty).toBe(false);
  await act(() => noBlur().bind('first').onChangeText('valid'));
  expect(noBlur().bind('first').error).toBe(false);
});
