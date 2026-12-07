import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function SignUpRoute() {
  return (
    <PlaceholderScreen
      title="Create account"
      description="Register a new Itemize account."
      links={[{ label: 'Already have an account? Sign in', href: '/sign-in' }]}
    />
  );
}
