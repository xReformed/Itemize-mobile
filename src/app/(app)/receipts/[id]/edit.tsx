import { Stack, useLocalSearchParams } from 'expo-router';

import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function EditReceiptRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      <Stack.Screen options={{ title: 'Edit receipt' }} />
      <PlaceholderScreen
        title={`Edit receipt ${id}`}
        description="Correct the fields the AI extracted, starting with the low-confidence ones."
      />
    </>
  );
}
