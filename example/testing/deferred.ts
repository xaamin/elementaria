export function deferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;

  const promise = new Promise<T>((success, failure) => {
    resolve = success;
    reject = failure;
  });

  return { promise, resolve, reject };
}
