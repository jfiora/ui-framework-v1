import { useState } from "react";
import { ScrollView, View } from "react-native";
import { Button, InsetCard, SegmentedControl, Text, useLaunchkit } from "@launchkit/ui-native";

export default function Today() {
  const { colors } = useLaunchkit();
  const [range, setRange] = useState("Week");
  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingBottom: 120, gap: 24 }}>
      <Text variant="ios-subheadline" tone="muted" style={{ marginHorizontal: 20, marginTop: 4 }}>Saturday, December 6</Text>

      <InsetCard>
        <Text variant="ios-footnote" style={{ color: colors.brandStrong, fontWeight: "600" }}>MORNING PAGES</Text>
        <Text variant="ios-title3" style={{ marginTop: 4 }}>How did you sleep?</Text>
        <Text variant="ios-subheadline" tone="muted" style={{ marginTop: 4 }}>Write one line. Lumen fills in the rest — weather, places and photos from today.</Text>
        <Button title="Write entry" size="lg" style={{ marginTop: 16 }} />
      </InsetCard>

      <View style={{ marginHorizontal: 16, gap: 12 }}>
        <Text variant="ios-title2">Your streak</Text>
        <SegmentedControl options={["Week", "Month", "Year"]} value={range} onChange={setRange} />
      </View>

      <View style={{ flexDirection: "row", gap: 12, marginHorizontal: 16 }}>
        {[{ v: "6", l: "entries this " + range.toLowerCase() }, { v: "42", l: "day streak" }].map((s) => (
          <View key={s.l} style={{ flex: 1, borderRadius: 12, padding: 16, backgroundColor: colors.surface }}>
            <Text variant="ios-large-title">{s.v}</Text>
            <Text variant="ios-footnote" tone="muted">{s.l}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
