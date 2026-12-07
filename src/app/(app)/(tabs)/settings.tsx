import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function SettingsRoute() {
  return (
    <PlaceholderScreen
      title="Settings"
      description="Account, preferences and sign out."
      links={[{ label: 'Open the sign-in screen', href: '/sign-in' }]}
    />
  );
}
