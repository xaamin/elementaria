import { useEffect, useRef, useState } from 'react';

type PostSummary = { id: number; title: string };

export type RequestProgress = {
  pendingStep: number | null;
  completedSteps: number[];
  result: PostSummary | null;
  error: string;
};

export function useStepRequest() {
  const activeRequest = useRef<AbortController | null>(null);

  const [progress, setProgress] = useState<RequestProgress>({
    pendingStep: null,
    completedSteps: [],
    result: null,
    error: '',
  });

  useEffect(
    () => () => {
      const controller = activeRequest.current;

      activeRequest.current = null;
      controller?.abort();
    },
    [],
  );

  const runStep = async (step: number) => {
    const controller = new AbortController();

    const timeout = setTimeout(() => controller.abort(), 10000);

    const minimumLoading = new Promise<void>((resolve) =>
      setTimeout(resolve, 800),
    );

    activeRequest.current = controller;
    setProgress((current) => ({
      ...current,
      pendingStep: step,
      result: null,
      error: '',
    }));

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${step + 1}`,
        {
          method: 'GET',
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          signal: controller.signal,
        },
      );

      if (!response.ok) {
        throw new Error(`JSONPlaceholder respondio HTTP ${response.status}.`);
      }

      const post: unknown = await response.json();

      if (
        !post ||
        typeof post !== 'object' ||
        !('id' in post) ||
        typeof post.id !== 'number' ||
        post.id !== step + 1 ||
        !('title' in post) ||
        typeof post.title !== 'string'
      ) {
        throw new Error(
          'La respuesta de JSONPlaceholder no tiene el formato esperado.',
        );
      }

      const result: PostSummary = { id: post.id, title: post.title };

      await minimumLoading;

      if (controller.signal.aborted) {
        throw new Error('La solicitud fue cancelada.');
      }

      if (activeRequest.current !== controller) {
        return false;
      }

      setProgress((current) => ({
        ...current,
        completedSteps: current.completedSteps.includes(step)
          ? current.completedSteps
          : [...current.completedSteps, step],
        result,
      }));

      return true;
    } catch (cause) {
      if (activeRequest.current === controller) {
        let error = 'No se pudo consultar JSONPlaceholder.';

        if (controller.signal.aborted) {
          error = 'La solicitud tardo demasiado. Vuelve a intentarlo.';
        } else if (cause instanceof Error) {
          error = cause.message;
        }

        setProgress((current) => ({ ...current, error }));
      }

      return false;
    } finally {
      clearTimeout(timeout);

      if (activeRequest.current === controller) {
        activeRequest.current = null;
        setProgress((current) => ({ ...current, pendingStep: null }));
      }
    }
  };

  return { runStep, progress };
}
