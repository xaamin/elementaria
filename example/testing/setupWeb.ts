/**
 * react-aria (≥3.48) define `window.visualViewport` en `NODE_ENV=test` si no
 * existe. react-native-web lo prefiere a `documentElement.clientWidth`, que
 * es la dimensión que simulan los tests. Declarar la propiedad como
 * `undefined` impide ese polyfill y conserva el comportamiento de jsdom.
 */
if (!Reflect.has(window, 'visualViewport')) {
  Object.defineProperty(window, 'visualViewport', {
    configurable: true,
    value: undefined,
    writable: true,
  });
}

/**
 * jsdom no trae `TextEncoder`/`TextDecoder`, que pide `laravel-echo` al cargar
 * el cliente de tiempo real (`hooks/useRealtime`); los de Node son los mismos
 * del navegador.
 */
if (typeof globalThis.TextEncoder === 'undefined') {
  const { TextDecoder, TextEncoder } = require('util');

  Object.assign(globalThis, { TextDecoder, TextEncoder });
}
