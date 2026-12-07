import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function HomeRoute() {
  return (
    <PlaceholderScreen
      title="Home"
      description="Recent receipts and receipts still processing."
      links={[
        { label: 'Scan a receipt', href: '/scan' },
        { label: 'Open a sample receipt', href: { pathname: '/receipts/[id]', params: { id: 'sample' } } },
      ]}
    />
  );
}
