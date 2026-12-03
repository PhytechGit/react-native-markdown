import { REACT_ELEMENT_KEY } from '@/renderer/constants/renderer.constants';

const isPlainObject = (value: object): value is Record<string, unknown> => {
  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && !(REACT_ELEMENT_KEY in value);
};

const isArrayEqual = (a: readonly unknown[], b: readonly unknown[]) => {
  if (a.length !== b.length) {
    return false;
  }
  for (let index = 0; index < a.length; index += 1) {
    if (!isDeepEqual(a[index], b[index])) {
      return false;
    }
  }
  return true;
};

const isObjectEqual = (a: Record<string, unknown>, b: Record<string, unknown>) => {
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) {
    return false;
  }
  for (const key of keys) {
    if (!(key in b) || !isDeepEqual(a[key], b[key])) {
      return false;
    }
  }
  return true;
};

export const isDeepEqual = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) {
    return true;
  }
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return false;
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b) && isArrayEqual(a, b);
  }
  return isPlainObject(a) && isPlainObject(b) && isObjectEqual(a, b);
};
