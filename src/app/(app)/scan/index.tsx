import { PlaceholderScreen } from '@/components/layout/placeholder-screen';

export default function ScanRoute() {
  return (
    <PlaceholderScreen
      title="Scan"
      description="Document scanner with auto-crop, or import an image from the gallery."
      links={[
        { label: 'Continue to preview', href: '/scan/preview' },
        { label: 'Close', href: '/', dismissTo: true },
      ]}
    />
  );
}
