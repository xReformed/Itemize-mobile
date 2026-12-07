import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ForgotPasswordRoute() {
  return (
    <PlaceholderScreen
      title="Forgot password"
      description="Request a password reset email."
      links={[{ label: 'Open the reset link', href: '/reset-password' }]}
    />
  );
}
