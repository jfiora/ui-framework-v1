import { useEffect, useRef, type ReactNode } from "react";
import {
  Animated, Pressable, StyleSheet, Text as RNText, TextInput, View,
  type PressableProps, type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewProps, type ViewStyle,
} from "react-native";
import * as Haptics from "expo-haptics";
import { duration, isCupertino, radius, spacing, typeScale, type ThemeName } from "@launchkit/tokens";
import { fontFamily } from "./fonts";
import { useLaunchkit } from "./theme";

/* ---------- Text ---------- */
export type TextVariant = keyof typeof typeScale;

function familyFor(variant: TextVariant, theme: ThemeName): string | undefined {
  const s = typeScale[variant];
  // Cupertino y estilos iOS: fuente del sistema (SF Pro en iOS, Roboto en Android)
  if (s.family === "system" || (isCupertino(theme) && s.family !== "mono")) return undefined;
  if (s.family === "display") return theme === "terminal" ? fontFamily.mono[500] : fontFamily.display;
  if (s.family === "mono") return s.fontWeight >= 500 ? fontFamily.mono[500] : fontFamily.mono[400];
  return s.fontWeight >= 600 ? fontFamily.sans[600] : s.fontWeight >= 500 ? fontFamily.sans[500] : fontFamily.sans[400];
}

export function Text({ variant = "body", tone = "ink", style, ...p }: TextProps & {
  variant?: TextVariant; tone?: "ink" | "muted" | "brand" | "positive" | "negative" | "onBrand";
}) {
  const { colors, name } = useLaunchkit();
  const s = typeScale[variant];
  const color = { ink: colors.ink, muted: colors.inkMuted, brand: colors.brandStrong, positive: colors.positive, negative: colors.negative, onBrand: colors.onBrand }[tone];
  const upper = variant === "eyebrow";
  const family = familyFor(variant, name);
  return (
    <RNText
      style={[{ color, fontFamily: family, fontWeight: family ? undefined : (String(s.fontWeight) as TextStyle["fontWeight"]), fontSize: s.fontSize, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, textTransform: upper ? "uppercase" : undefined }, style]}
      {...p}
    />
  );
}

/* ---------- Button ---------- */
type Variant = "primary" | "secondary" | "ghost";
export function Button({ title, variant = "primary", size = "md", haptic = true, style, onPress, disabled, ...p }: PressableProps & {
  title: string; variant?: Variant; size?: "sm" | "md" | "lg"; haptic?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const { colors, name } = useLaunchkit();
  const cupertino = isCupertino(name);
  const scale = useRef(new Animated.Value(1)).current;
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 10 }).start();
  const h = { sm: 36, md: 44, lg: 52 }[size];
  const bg = { primary: colors.brand, secondary: colors.surface2, ghost: "transparent" }[variant];
  const fg = variant === "primary" ? colors.onBrand : colors.ink;
  return (
    <Animated.View style={[{ transform: [{ scale }], opacity: disabled ? 0.45 : 1 }, style]}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPressIn={() => to(0.96)}
        onPressOut={() => to(1)}
        onPress={(e) => { if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress?.(e); }}
        style={[
          styles.btn,
          { height: h, paddingHorizontal: size === "sm" ? 14 : size === "lg" ? 26 : 20, backgroundColor: bg },
          variant === "secondary" && { borderWidth: 1, borderColor: colors.line },
          variant === "primary" && !disabled && !cupertino && { shadowColor: colors.brand, shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
        ]}
        {...p}
      >
        <Text variant={cupertino ? "ios-headline" : "body-strong"} style={{ color: fg, fontSize: size === "sm" ? 14 : size === "lg" ? 17 : 15 }}>{title}</Text>
      </Pressable>
    </Animated.View>
  );
}

/* ---------- Badge ---------- */
export function Badge({ label, tone = "brand", dot }: { label: string; tone?: "brand" | "neutral"; dot?: boolean }) {
  const { colors } = useLaunchkit();
  const fg = tone === "brand" ? colors.brandStrong : colors.inkMuted;
  return (
    <View style={[styles.badge, { backgroundColor: tone === "brand" ? colors.brandSoft : colors.surface2 }]}>
      {dot && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: fg }} />}
      <Text variant="eyebrow" style={{ color: fg, fontSize: 11 }}>{label}</Text>
    </View>
  );
}

/* ---------- Card ---------- */
export function Card({ style, size = "md", ...p }: ViewProps & { size?: "md" | "xl" }) {
  const { colors } = useLaunchkit();
  return (
    <View
      style={[{ backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1, borderRadius: size === "xl" ? radius.xl : radius.lg, padding: size === "xl" ? spacing[6] : spacing[5] }, style]}
      {...p}
    />
  );
}

/* ---------- Input ---------- */
export function Input({ label, help, style, ...p }: TextInputProps & { label?: string; help?: string }) {
  const { colors, name } = useLaunchkit();
  return (
    <View style={{ gap: 6 }}>
      {label && <Text variant="small" style={{ fontFamily: fontFamily.sans[500] }}>{label}</Text>}
      <TextInput
        placeholderTextColor={colors.inkMuted}
        selectionColor={colors.brand}
        keyboardAppearance={name === "daylight" ? "light" : "dark"}
        style={[{ height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: colors.lineStrong, backgroundColor: colors.surface, paddingHorizontal: 16, color: colors.ink, fontFamily: fontFamily.sans[400], fontSize: 16 } as TextStyle, style]}
        {...p}
      />
      {help && <Text variant="small" tone="muted" style={{ fontSize: 13 }}>{help}</Text>}
    </View>
  );
}

/* ---------- Data ---------- */
export function Delta({ value }: { value: number }) {
  const up = value >= 0;
  return <Text variant="data" tone={up ? "positive" : "negative"} style={{ fontSize: 13 }}>{up ? "▲ +" : "▼ −"}{Math.abs(value)}%</Text>;
}

export function StatTile({ label, value, delta, style }: { label: string; value: string; delta?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <Card style={style}>
      <Text variant="eyebrow" tone="muted">{label}</Text>
      <Text variant="display-m" style={{ marginTop: spacing[3] }}>{value}</Text>
      {delta !== undefined && <View style={{ marginTop: spacing[2] }}><Delta value={delta} /></View>}
    </Card>
  );
}

export type ListItem = { id: string; name: string; meta?: string; value: string; delta?: number };
export function List({ items, ranked, onPressItem }: { items: ListItem[]; ranked?: boolean; onPressItem?: (it: ListItem) => void }) {
  const { colors } = useLaunchkit();
  return (
    <Card style={{ padding: spacing[2] }}>
      {items.map((it, i) => (
        <Pressable key={it.id} onPress={() => onPressItem?.(it)} style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.surface2 }]}>
          {ranked && <Text variant="data" tone="muted" style={{ width: 20, fontSize: 13 }}>{i + 1}</Text>}
          <View style={[styles.avatar, { backgroundColor: colors.brandSoft }]}>
            <Text variant="body-strong" tone="brand" style={{ fontSize: 14 }}>{it.name[0]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="body-strong" numberOfLines={1} style={{ fontSize: 15 }}>{it.name}</Text>
            {it.meta && <Text variant="small" tone="muted" numberOfLines={1} style={{ fontSize: 13 }}>{it.meta}</Text>}
          </View>
          <View style={{ alignItems: "flex-end" }}>
            <Text variant="data">{it.value}</Text>
            {it.delta !== undefined && <Delta value={it.delta} />}
          </View>
        </Pressable>
      ))}
    </Card>
  );
}

/* ---------- Toast ---------- */
export function Toast({ message, visible, icon }: { message: string; visible: boolean; icon?: ReactNode }) {
  const { colors } = useLaunchkit();
  const y = useRef(new Animated.Value(80)).current;
  useEffect(() => {
    if (visible) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.spring(y, { toValue: visible ? 0 : 80, useNativeDriver: true, speed: 14, bounciness: 8 }).start();
  }, [visible, y]);
  return (
    <Animated.View pointerEvents="none" style={[styles.toastWrap, { transform: [{ translateY: y }], opacity: y.interpolate({ inputRange: [0, 80], outputRange: [1, 0] }) }]}>
      <View style={[styles.toast, { backgroundColor: colors.surface, borderColor: colors.line }]}>
        <View style={[styles.toastIc, { backgroundColor: colors.brandSoft }]}>{icon ?? <Text tone="brand" variant="body-strong">✓</Text>}</View>
        <Text variant="body-strong" style={{ fontSize: 15 }}>{message}</Text>
      </View>
    </Animated.View>
  );
}

/* ---------- Tab bar (píldora flotante) ---------- */
/** Contenedor de la tab bar flotante. Con expo-router/ui: <TabList asChild><TabBarShell>…</TabBarShell></TabList> */
export function TabBarShell({ bottomInset = 0, style, children, ...p }: ViewProps & { bottomInset?: number }) {
  const { colors } = useLaunchkit();
  return (
    <View style={{ position: "absolute", left: spacing[4], right: spacing[4], bottom: Math.max(bottomInset, spacing[4]) }}>
      <View {...p} style={[style, styles.tabbar, { backgroundColor: colors.surface, borderColor: colors.line }]}>{children}</View>
    </View>
  );
}

/** Botón de tab. Recibe isFocused/onPress de <TabTrigger asChild>. */
export function TabBarButton({ label, icon, isFocused, onPress, style: _ignored, ...p }: PressableProps & {
  label: string; icon: (color: string) => ReactNode; isFocused?: boolean;
}) {
  const { colors } = useLaunchkit();
  const c = isFocused ? colors.brandStrong : colors.inkMuted;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: !!isFocused }}
      {...p}
      onPress={(e) => { Haptics.selectionAsync(); onPress?.(e); }}
      style={styles.tab}
    >
      <View style={styles.tabInner}>
        {icon(c)}
        <Text variant="small" style={{ color: c, fontSize: 11, lineHeight: 14, fontFamily: fontFamily.sans[500] }}>{label}</Text>
      </View>
    </Pressable>
  );
}

/* ---------- Screen ---------- */
export function useScreenStyle() {
  const { colors } = useLaunchkit();
  return { flex: 1, backgroundColor: colors.bg } as ViewStyle;
}

export const motion = duration;

const styles = StyleSheet.create({
  btn: { borderRadius: radius.pill, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 8 },
  badge: { flexDirection: "row", alignItems: "center", gap: 6, height: 24, paddingHorizontal: 10, borderRadius: radius.pill, alignSelf: "flex-start" },
  row: { flexDirection: "row", alignItems: "center", gap: spacing[3], paddingVertical: 10, paddingHorizontal: spacing[3], borderRadius: radius.md },
  avatar: { width: 36, height: 36, borderRadius: radius.sm, alignItems: "center", justifyContent: "center" },
  toastWrap: { position: "absolute", left: 0, right: 0, bottom: 110, alignItems: "center" },
  toast: { flexDirection: "row", alignItems: "center", gap: spacing[3], paddingVertical: 12, paddingLeft: 12, paddingRight: 16, borderRadius: radius.pill, borderWidth: 1, shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 8 },
  toastIc: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  tabbar: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", height: 64, paddingHorizontal: 8, borderRadius: radius.pill, borderWidth: 1, shadowColor: "#000", shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 10 },
  tab: { minWidth: 64, paddingVertical: 8, alignItems: "center" },
  tabInner: { flexDirection: "column", alignItems: "center", gap: 4 },
});
