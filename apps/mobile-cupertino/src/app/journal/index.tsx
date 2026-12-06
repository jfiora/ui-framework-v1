import { ScrollView } from "react-native";
import { Stack } from "expo-router";
import { Cell, GroupedSection, useLaunchkit } from "@launchkit/ui-native";

const entries = {
  "This week": [
    { id: "1", title: "Shipped the release", subtitle: "Friday · Buenos Aires" },
    { id: "2", title: "Rainy, stayed in", subtitle: "Thursday · Home" },
    { id: "3", title: "Dinner at Lu's", subtitle: "Wednesday · Palermo" },
  ],
  "Last week": [
    { id: "4", title: "Long run by the river", subtitle: "Sunday · Costanera" },
    { id: "5", title: "First day at the new desk", subtitle: "Monday · Office" },
  ],
};

export default function Journal() {
  const { colors } = useLaunchkit();
  return (
    <>
      <Stack.Screen options={{ headerSearchBarOptions: { placeholder: "Search entries" } }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingTop: 8, paddingBottom: 120, gap: 28 }}>
        {Object.entries(entries).map(([header, rows]) => (
          <GroupedSection key={header} header={header}>
            {rows.map((r) => <Cell key={r.id} title={r.title} subtitle={r.subtitle} chevron onPress={() => {}} />)}
          </GroupedSection>
        ))}
      </ScrollView>
    </>
  );
}
