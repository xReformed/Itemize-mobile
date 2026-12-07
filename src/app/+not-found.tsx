import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function NotFoundRoute() {
  return (
    <PlaceholderScreen
      title="Page not found"
      description="This screen doesn't exist."
      links={[{ label: 'Go home', href: '/' }]}
    />
  );
}
