import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ResetPasswordRoute() {
  return (
    <PlaceholderScreen
      title="Reset password"
      description="Opened from the reset email via itemize://reset-password?token=…"
      links={[{ label: 'Back to sign in', href: '/sign-in' }]}
    />
  );
}
