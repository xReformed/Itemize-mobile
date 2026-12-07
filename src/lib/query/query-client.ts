import { focusManager, onlineManager, QueryClient } from '@tanstack/react-query';
import * as Network from 'expo-network';
import { AppState, Platform } from 'react-native';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Avoid refetching on every screen mount; data younger than this is reused.
      staleTime: 30_000,
    },
  },
});

// React Native has no window focus event: treat "app returned to the foreground" as focus,
// so stale queries refetch when the user comes back to the app.
focusManager.setEventListener((setFocused) => {
  const subscription = AppState.addEventListener('change', (status) => {
    if (Platform.OS !== 'web') {
      setFocused(status === 'active');
    }
  });
  return () => subscription.remove();
});

// Pause queries while offline and refetch when the connection comes back.
onlineManager.setEventListener((setOnline) => {
  let receivedEvent = false;
  const subscription = Network.addNetworkStateListener((state) => {
    receivedEvent = true;
    setOnline(!!state.isConnected);
  });
  Network.getNetworkStateAsync()
    .then((state) => {
      if (!receivedEvent) {
        setOnline(!!state.isConnected);
      }
    })
    .catch(() => {
      // Can reject on some platforms; the listener above still reports changes.
    });
  return () => subscription.remove();
});
