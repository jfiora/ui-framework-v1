import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Badge, Button, List, StatTile, Text, Toast, useLaunchkit } from "@launchkit/ui-native";
import { spacing } from "@launchkit/tokens";

const leaders = [
  { id: "1", name: "Sofía M.", meta: "42-day streak", value: "8.8K", delta: 12.4 },
  { id: "2", name: "Tomás R.", meta: "31-day streak", value: "6.3K", delta: 4.1 },
  { id: "3", name: "Lu P.", meta: "12-day streak", value: "4.8K", delta: -2 },
];

export default function Home() {
  const { colors } = useLaunchkit();
  const insets = useSafeAreaInsets();
  const [saved, setSaved] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + spacing[6], paddingHorizontal: spacing[4], paddingBottom: 140, gap: spacing[6] }}>
        <View style={{ gap: spacing[2] }}>
          <Text variant="eyebrow" tone="muted">Saturday, Dec 6</Text>
          <Text variant="display-m">Good morning, Sol</Text>
        </View>

        <View style={{ flexDirection: "row", gap: spacing[3] }}>
          <StatTile label="This week" value="5/7" delta={12.4} style={{ flex: 1 }} />
          <StatTile label="Streak" value="42d" style={{ flex: 1 }} />
        </View>

        <View style={{ gap: spacing[3] }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[2] }}>
            <Text variant="title">Leaderboard</Text>
            <Badge label="Live" dot />
          </View>
          <List ranked items={leaders} />
        </View>

        <Button title="Log today" size="lg" onPress={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }} />
      </ScrollView>
      <Toast visible={saved} message="Streak saved. 43 days" />
    </View>
  );
}
