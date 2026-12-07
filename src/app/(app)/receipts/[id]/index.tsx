import { Stack, useLocalSearchParams } from 'expo-router';

import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ReceiptDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: 'Receipt' }} />
      <PlaceholderScreen
        title={`Receipt ${id}`}
        description="Receipt detail with the original image."
        links={[{ label: 'Edit receipt', href: { pathname: '/receipts/[id]/edit', params: { id } } }]}
      />
    </>
  );
}
