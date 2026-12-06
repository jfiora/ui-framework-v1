import { Platform } from "react-native";
import { Stack } from "expo-router";
import { useLaunchkit } from "@launchkit/ui-native";

export default function SettingsLayout() {
  const { colors } = useLaunchkit();
  return (
    <Stack
      screenOptions={{
        headerLargeTitle: true,
        // iOS: header de vidrio sobre el contenido (el sistema ajusta los insets)
        headerTransparent: Platform.OS === "ios",
        headerBlurEffect: "systemChromeMaterial",
        headerLargeTitleShadowVisible: false,
        headerShadowVisible: false,
        headerTintColor: colors.brand,
        headerStyle: Platform.OS === "ios" ? undefined : { backgroundColor: colors.bg },
        headerTitleStyle: { color: colors.ink },
        headerLargeTitleStyle: { color: colors.ink },
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Settings" }} />
    </Stack>
  );
}
