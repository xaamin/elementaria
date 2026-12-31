/**
 * Sustituye react-native-reanimated por `mocks/reanimated.tsx` en ambos
 * proyectos de Jest: su runtime nativo (worklets) no existe en las pruebas.
 */
import { jest } from '@jest/globals';

jest.mock('react-native-reanimated', () =>
  jest.requireActual('./mocks/reanimated'),
);
