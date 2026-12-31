import { afterEach, expect, jest, test } from '@jest/globals';
import { act, render, screen, userEvent } from '@testing-library/react-native';

import { deferred } from '@/testing/deferred';

import { StepperRequest } from './StepperRequest';

type RequestOptions = RequestInit & { signal: AbortSignal };

type Request = { url: string; options: RequestOptions };

type Fetcher = (url: string, options: RequestOptions) => Promise<Response>;

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

function responseFor(url: string) {
  const id = Number(new URL(url).pathname.split('/').at(-1));

  return new Response(JSON.stringify({ id, title: `Public post ${id}` }), {
    status: 200,
  });
}

function pendingUntilAborted(_url: string, { signal }: RequestOptions) {
  return new Promise<Response>((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('Aborted')), {
      once: true,
    });
  });
}

function mockRequests(fetcher: Fetcher = async (url) => responseFor(url)) {
  const requests: Request[] = [];

  jest.useFakeTimers({
    doNotFake: ['setImmediate', 'nextTick', 'performance'],
  });

  jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const url = String(input);

    if (!init?.signal) {
      throw new Error('Requests must be cancellable');
    }

    const options: RequestOptions = { ...init, signal: init.signal };

    requests.push({ url, options });

    return fetcher(url, options);
  });

  return requests;
}

async function waitForMinimumLoading(time = 800) {
  await act(async () => {
    jest.advanceTimersByTime(time);
  });
}

function setupUser() {
  return userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
}

test('valida cada paso antes de consultar y termina sin enviar los datos del formulario', async () => {
  const requests = mockRequests();
  const user = setupUser();

  await render(<StepperRequest />);

  const email = screen.getByLabelText('Email de la cuenta');

  await user.press(screen.getByRole('button', { name: 'Siguiente' }));

  expect(screen.getByRole('button', { name: 'Step 1: Cuenta' })).toBeSelected();
  expect(screen.getByText('El campo email es obligatorio.')).toBeOnTheScreen();
  expect(requests).toHaveLength(0);

  await user.type(email, 'invalid-email');
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));

  expect(screen.getByRole('button', { name: 'Step 1: Cuenta' })).toBeSelected();
  expect(requests).toHaveLength(0);

  await user.clear(email);
  await user.type(email, 'demo@example.com');
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));
  await waitForMinimumLoading();

  expect(screen.getByRole('button', { name: 'Step 2: Perfil' })).toBeSelected();
  expect(screen.getByText('Respuesta #1: Public post 1')).toBeOnTheScreen();
  expect(requests).toHaveLength(1);

  await user.press(screen.getByRole('button', { name: 'Siguiente' }));

  expect(screen.getByRole('button', { name: 'Step 2: Perfil' })).toBeSelected();
  expect(screen.getByText(/El campo name es obligatorio/)).toBeOnTheScreen();
  expect(requests).toHaveLength(1);

  await user.type(screen.getByLabelText('Nombre del perfil'), 'Ana Demo');
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));
  await waitForMinimumLoading();

  expect(
    screen.getByRole('button', { name: 'Step 3: Revision' }),
  ).toBeSelected();
  expect(screen.getByText('Email: demo@example.com')).toBeOnTheScreen();
  expect(screen.getByText('Nombre: Ana Demo')).toBeOnTheScreen();

  await user.press(screen.getByRole('button', { name: 'Completar' }));
  await waitForMinimumLoading();

  expect(screen.getByText(/Registro completado/)).toBeOnTheScreen();
  expect(
    screen.getByText('Solicitudes completadas: 3/3 (100%)'),
  ).toBeOnTheScreen();
  expect(requests).toHaveLength(3);

  for (const [index, { url, options }] of requests.entries()) {
    expect(url).toBe(`https://jsonplaceholder.typicode.com/posts/${index + 1}`);
    expect(options).toMatchObject({
      method: 'GET',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    expect(options.body).toBeUndefined();
    expect(options.headers).toBeUndefined();
  }

  expect(JSON.stringify(requests)).not.toContain('demo@example.com');
  expect(JSON.stringify(requests)).not.toContain('Ana Demo');

  await user.press(screen.getByRole('button', { name: 'Anterior' }));

  expect(screen.getByRole('button', { name: 'Step 2: Perfil' })).toBeSelected();
  expect(screen.getByDisplayValue('Ana Demo')).toBeOnTheScreen();
  expect(screen.queryByText(/Registro completado/)).toBeNull();
  expect(requests).toHaveLength(3);
});

test('la carga sigue visible hasta que terminan la respuesta y la espera mínima', async () => {
  const { promise, resolve: finishRequest } = deferred<Response>();
  const requests = mockRequests(() => promise);
  const user = setupUser();

  await render(<StepperRequest />);
  await user.type(
    screen.getByLabelText('Email de la cuenta'),
    'demo@example.com',
  );
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));

  expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled();
  expect(
    screen.getByText('Consultando JSONPlaceholder /posts/1...'),
  ).toBeOnTheScreen();
  expect(screen.queryByText(/completadas: 1\/3/)).toBeNull();

  await act(async () => {
    finishRequest(responseFor(requests[0].url));
    jest.advanceTimersByTime(799);
  });

  expect(
    screen.getByText('Consultando JSONPlaceholder /posts/1...'),
  ).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled();

  await waitForMinimumLoading(1);

  expect(
    screen.queryByText('Consultando JSONPlaceholder /posts/1...'),
  ).toBeNull();
  expect(
    screen.getByText('Solicitudes completadas: 1/3 (33%)'),
  ).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Step 2: Perfil' })).toBeSelected();
});

test.each([
  ['http', 'JSONPlaceholder respondio HTTP 503.'],
  ['network', 'Network unavailable'],
  ['format', 'La respuesta de JSONPlaceholder no tiene el formato esperado.'],
])(
  'los errores %s bloquean el avance y permiten reintentar el mismo post',
  async (failure, message) => {
    let attempts = 0;

    const requests = mockRequests(async (url) => {
      attempts++;

      if (attempts === 1) {
        if (failure === 'network') {
          throw new Error('Network unavailable');
        }

        if (failure === 'http') {
          return new Response(null, { status: 503 });
        }

        return new Response(JSON.stringify({ id: 99, title: 'Wrong post' }));
      }

      return responseFor(url);
    });
    const user = setupUser();

    await render(<StepperRequest />);
    await user.type(
      screen.getByLabelText('Email de la cuenta'),
      'demo@example.com',
    );
    await user.press(screen.getByRole('button', { name: 'Siguiente' }));
    await waitForMinimumLoading();

    expect(
      screen.getByText(`${message} Pulsa de nuevo para reintentar.`),
    ).toBeOnTheScreen();
    expect(screen.queryByText(/completadas: 1\/3/)).toBeNull();
    expect(
      screen.getByRole('button', { name: 'Step 1: Cuenta' }),
    ).toBeSelected();

    await user.press(screen.getByRole('button', { name: 'Siguiente' }));
    await waitForMinimumLoading();

    expect(requests[1].url).toBe(requests[0].url);
    expect(screen.queryByText(/Pulsa de nuevo para reintentar/)).toBeNull();
    expect(
      screen.getByText('Solicitudes completadas: 1/3 (33%)'),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Step 2: Perfil' }),
    ).toBeSelected();
  },
);

test('los tiempos agotados abortan la petición, muestran un error y restauran la navegación', async () => {
  const requests = mockRequests(pendingUntilAborted);
  const user = setupUser();

  await render(<StepperRequest />);
  await user.type(
    screen.getByLabelText('Email de la cuenta'),
    'demo@example.com',
  );
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));
  await waitForMinimumLoading(10000);

  expect(requests[0].options.signal.aborted).toBe(true);
  expect(
    screen.queryByText('Consultando JSONPlaceholder /posts/1...'),
  ).toBeNull();
  expect(screen.getByText(/tardo demasiado/)).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Siguiente' })).toBeEnabled();
  expect(screen.getByRole('button', { name: 'Step 1: Cuenta' })).toBeSelected();
});

test('desmontar cancela la petición pública sin avanzar', async () => {
  const requests = mockRequests(pendingUntilAborted);
  const user = setupUser();

  await render(<StepperRequest />);
  await user.type(
    screen.getByLabelText('Email de la cuenta'),
    'demo@example.com',
  );
  await user.press(screen.getByRole('button', { name: 'Siguiente' }));
  await screen.unmount();

  expect(requests[0].options.signal.aborted).toBe(true);
});
