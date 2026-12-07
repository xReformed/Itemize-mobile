import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ScanReviewRoute() {
  return (
    <PlaceholderScreen
      title="Review"
      description="Extraction results arrive here; the user confirms the line items."
      links={[{ label: 'Done', href: '/', dismissTo: true }]}
    />
  );
}
