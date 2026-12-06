import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card, Input, Text, useLaunchkit } from "@launchkit/ui-native";
import { spacing } from "@launchkit/tokens";

const ideas = [
  { eyebrow: "Morning", title: "10-minute walk", body: "The easiest streak to keep." },
  { eyebrow: "Focus", title: "No phone till 10am", body: "Popular with 2.3K people this week." },
  { eyebrow: "Health", title: "Drink 2L of water", body: "Log it with one tap." },
];

export default function Explore() {
  const { colors } = useLaunchkit();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingTop: insets.top + spacing[6], paddingHorizontal: spacing[4], paddingBottom: 140, gap: spacing[5] }}>
      <Text variant="display-m">Explore</Text>
      <Input placeholder="Search habits" returnKeyType="search" />
      {ideas.map((i) => (
        <Card key={i.title} size="xl">
          <Text variant="eyebrow" tone="brand">{i.eyebrow}</Text>
          <Text variant="display-m" style={{ fontSize: 26, lineHeight: 28, marginTop: spacing[2] }}>{i.title}</Text>
          <Text tone="muted" style={{ marginTop: spacing[2] }}>{i.body}</Text>
        </Card>
      ))}
      <View />
    </ScrollView>
  );
}
