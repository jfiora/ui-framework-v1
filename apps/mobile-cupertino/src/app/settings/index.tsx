import { useState } from "react";
import { ScrollView } from "react-native";
import { Cell, GroupedSection, systemColors, useLaunchkit } from "@launchkit/ui-native";

export default function Settings() {
  const { colors } = useLaunchkit();
  const [reminder, setReminder] = useState(true);
  const [sync, setSync] = useState(true);
  const [faceId, setFaceId] = useState(false);

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingTop: 8, paddingBottom: 120, gap: 28 }}>
      <GroupedSection>
        <Cell title="Sol Fernández" subtitle="Lumen Plus · sol@lumen.app" icon={{ ios: "person.fill", android: "person", web: "person" }} iconColor={systemColors.gray} chevron onPress={() => {}} />
      </GroupedSection>

      <GroupedSection header="Preferences" footer="Reminders arrive once a day, at the time you usually write.">
        <Cell title="Daily reminder" icon={{ ios: "bell.fill", android: "notifications", web: "notifications" }} iconColor={systemColors.red} toggle={{ value: reminder, onValueChange: setReminder }} />
        <Cell title="iCloud Sync" icon={{ ios: "icloud.fill", android: "cloud", web: "cloud" }} iconColor={systemColors.blue} toggle={{ value: sync, onValueChange: setSync }} />
        <Cell title="Lock with Face ID" icon={{ ios: "faceid", android: "lock", web: "lock" }} iconColor={systemColors.green} toggle={{ value: faceId, onValueChange: setFaceId }} />
        <Cell title="Appearance" detail="System" icon={{ ios: "circle.lefthalf.filled", android: "contrast", web: "contrast" }} iconColor={systemColors.indigo} chevron onPress={() => {}} />
      </GroupedSection>

      <GroupedSection header="Data">
        <Cell title="Export entries" detail="214" chevron onPress={() => {}} />
        <Cell title="Delete all entries" destructive onPress={() => {}} />
      </GroupedSection>
    </ScrollView>
  );
}
