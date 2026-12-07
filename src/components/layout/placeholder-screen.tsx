import { Link, type Href } from 'expo-router';
import { Text, View } from 'react-native';

type PlaceholderLink = {
  label: string;
  href: Href;
  /** Go back to an existing screen instead of pushing a new one (e.g. closing the scan modal). */
  dismissTo?: boolean;
};

type PlaceholderScreenProps = {
  title: string;
  description: string;
  links?: PlaceholderLink[];
};

/**
 * Temporary stand-in for screens that aren't built yet, so every route renders and can be navigated.
 * Delete this once each route renders its real screen from src/features.
 */
export function PlaceholderScreen({ title, description, links = [] }: PlaceholderScreenProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 bg-white p-6">
      <Text className="text-2xl font-semibold">{title}</Text>
      <Text className="text-center text-base text-neutral-500">{description}</Text>
      {links.map((link) => (
        <Link key={link.label} href={link.href} dismissTo={link.dismissTo} asChild>
          <Text className="py-1 text-base text-sky-700">{link.label}</Text>
        </Link>
      ))}
    </View>
  );
}
