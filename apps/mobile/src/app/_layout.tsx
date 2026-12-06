import { useEffect } from "react";
import { View } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { TabList, TabSlot, TabTrigger, Tabs } from "expo-router/ui";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { LaunchkitProvider, TabBarButton, TabBarShell, useLaunchkit, useLaunchkitFonts } from "@launchkit/ui-native";
import { icons } from "@/components/icons";
import { product } from "@/product";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useLaunchkitFonts();
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);
  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <LaunchkitProvider product={product}>
        <AppTabs />
      </LaunchkitProvider>
    </SafeAreaProvider>
  );
}

function AppTabs() {
  const { colors, dark } = useLaunchkit();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style={dark ? "light" : "dark"} />
      <Tabs>
        <TabSlot style={{ flex: 1 }} />
        <TabList asChild>
          <TabBarShell bottomInset={insets.bottom}>
            <TabTrigger name="index" href="/" asChild>
              <TabBarButton label="Home" icon={icons.home} />
            </TabTrigger>
            <TabTrigger name="explore" href="/explore" asChild>
              <TabBarButton label="Explore" icon={icons.explore} />
            </TabTrigger>
            <TabTrigger name="profile" href="/profile" asChild>
              <TabBarButton label="Profile" icon={icons.profile} />
            </TabTrigger>
          </TabBarShell>
        </TabList>
      </Tabs>
    </View>
  );
}
