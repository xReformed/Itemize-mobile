import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function SignInRoute() {
  return (
    <PlaceholderScreen
      title="Sign in"
      description="Email and password sign-in against the Itemize API."
      links={[
        { label: 'Create an account', href: '/sign-up' },
        { label: 'Forgot password?', href: '/forgot-password' },
        { label: 'Continue to the app', href: '/' },
      ]}
    />
  );
}
