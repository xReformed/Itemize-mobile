import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

/** Fast synchronous key-value storage for non-secret data. Not encrypted: never store tokens here. */
export const kv = createMMKV();

/** Storage adapter for zustand's `persist` middleware. */
export const zustandStorage: StateStorage = {
  getItem: (name) => kv.getString(name) ?? null,
  setItem: (name, value) => kv.set(name, value),
  removeItem: (name) => {
    kv.remove(name);
  },
};
