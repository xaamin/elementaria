/**
 * react-aria (≥3.48) instala en `NODE_ENV=test` un polyfill que lee
 * `window.screen`, inexistente en jest-expo nativo. Un objeto vacío evita
 * que falle la carga de los módulos que dependen de react-aria.
 */
if (typeof window !== 'undefined' && window.screen === undefined) {
  Object.defineProperty(window, 'screen', {
    configurable: true,
    value: {},
    writable: true,
  });
}
