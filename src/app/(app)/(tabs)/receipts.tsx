import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ReceiptsRoute() {
  return (
    <PlaceholderScreen
      title="Receipts"
      description="All receipts, with search and filters."
      links={[
        { label: 'Open a sample receipt', href: { pathname: '/receipts/[id]', params: { id: 'sample' } } },
      ]}
    />
  );
}
