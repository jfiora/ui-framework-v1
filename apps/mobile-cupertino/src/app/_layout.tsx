import { useMemo } from "react";
import { useColorScheme } from "react-native";
import { NativeTabs } from "expo-router/native-tabs";
import { ThemeProvider, DarkTheme, DefaultTheme } from "expo-router";
import { LaunchkitProvider, useLaunchkit } from "@launchkit/ui-native";
import { productFor } from "@/product";

export default function RootLayout() {
  const scheme = useColorScheme();
  const product = useMemo(() => productFor(scheme), [scheme]);
  return (
    <LaunchkitProvider product={product}>
      <Navigation />
    </LaunchkitProvider>
  );
}

function Navigation() {
  const { colors, dark } = useLaunchkit();
  const base = dark ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider value={{ ...base, colors: { ...base.colors, primary: colors.brand, background: colors.bg, card: colors.surface, text: colors.ink, border: colors.line } }}>
      {/* Tabs nativas: en iOS 26 son las de vidrio (Liquid Glass) del sistema */}
      <NativeTabs tintColor={colors.brand} minimizeBehavior="onScrollDown">
        <NativeTabs.Trigger name="(today)">
          <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: "sun.max", selected: "sun.max.fill" }} md="wb_sunny" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="journal">
          <NativeTabs.Trigger.Label>Journal</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: "book", selected: "book.fill" }} md="menu_book" />
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="settings">
          <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={{ default: "gearshape", selected: "gearshape.fill" }} md="settings" />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
