import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Badge, Button, Card, Input, Text, useLaunchkit } from "@launchkit/ui-native";
import { spacing } from "@launchkit/tokens";

export default function Profile() {
  const { colors } = useLaunchkit();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingTop: insets.top + spacing[6], paddingHorizontal: spacing[4], paddingBottom: 140, gap: spacing[5] }}>
      <View style={{ gap: spacing[2] }}>
        <Badge label="Pro" />
        <Text variant="display-m">Sol Fernández</Text>
        <Text tone="muted">Member since March</Text>
      </View>
      <Card style={{ gap: spacing[4] }}>
        <Text variant="title">Invite a friend</Text>
        <Input label="Email" placeholder="friend@email.com" keyboardType="email-address" autoCapitalize="none" help="We'll send them one invite. No spam." />
        <Button title="Send invite" variant="secondary" />
      </Card>
      <Button title="Sign out" variant="ghost" />
    </ScrollView>
  );
}
