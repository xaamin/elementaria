import { expect, jest, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react-native';

import { useValidator } from '@/hooks/useValidator';

type Credentials = {
  first: string;
  second: string;
};

const rules = { first: ['required', 'min:3'], second: ['required'] };

test('la validación aparece al salir del campo y se quita cuando se corrige', async () => {
  const { result } = await renderHook(() => {
    const { bind } = useValidator<Credentials>(rules, {});

    return { bind };
  });

  expect(result.current.bind('first').error).toBeUndefined();

  await act(() => result.current.bind('first').onChangeText('a'));

  expect(result.current.bind('first').error).toBeUndefined();

  await act(() => result.current.bind('first').onBlur());

  expect(result.current.bind('first').error).toEqual(expect.any(String));
  expect(result.current.bind('second').error).toBeUndefined();

  await act(() => result.current.bind('first').onChangeText('valid'));

  expect(result.current.bind('first').error).toBe(false);
});

test('un envío inválido se bloquea y reset reinicia el ciclo de validación', async () => {
  const onSubmit = jest.fn<(values: Credentials) => void>();
  const { result } = await renderHook(() => {
    const { bind, handleSubmit, reset } = useValidator<Credentials>(rules, {});

    return { bind, handleSubmit, reset };
  });

  await act(() => result.current.handleSubmit(onSubmit)());

  expect(onSubmit).not.toHaveBeenCalled();
  expect(result.current.bind('first').error).toEqual(expect.any(String));
  expect(result.current.bind('second').error).toEqual(expect.any(String));

  await act(() => {
    result.current.bind('first').onChangeText('valid');
    result.current.bind('second').onChangeText('valid');
  });
  await act(() => result.current.handleSubmit(onSubmit)());

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(onSubmit).toHaveBeenCalledWith({
    first: 'valid',
    second: 'valid',
  });

  await act(() => result.current.reset());

  expect(result.current.bind('first').error).toBeUndefined();
  expect(result.current.bind('second').error).toBeUndefined();

  await act(() => result.current.handleSubmit(onSubmit)());

  expect(onSubmit).toHaveBeenCalledTimes(1);
  expect(result.current.bind('first').error).toEqual(expect.any(String));
});
