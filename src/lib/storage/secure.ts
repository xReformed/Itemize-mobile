import * as SecureStore from 'expo-secure-store';

/** Every key kept in the iOS Keychain / Android Keystore. Secrets only; everything else goes in kv.ts. */
export type SecureKey = 'auth.accessToken' | 'auth.refreshToken';

export const secureStorage = {
  get: (key: SecureKey) => SecureStore.getItemAsync(key),
  set: (key: SecureKey, value: string) => SecureStore.setItemAsync(key, value),
  remove: (key: SecureKey) => SecureStore.deleteItemAsync(key),
};
