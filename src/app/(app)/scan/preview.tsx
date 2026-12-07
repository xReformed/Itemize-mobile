import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ScanPreviewRoute() {
  return (
    <PlaceholderScreen
      title="Preview"
      description="Confirm the crop, retake, or add more pages."
      links={[{ label: 'Upload and continue', href: '/scan/review' }]}
    />
  );
}
