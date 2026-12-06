/**
 * Componentes Cupertino (estilo iOS) para React Native.
 * Usar con un producto de tema "cupertino" o "cupertino-dark".
 */
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { Pressable, StyleSheet, Switch, View, type StyleProp, type ViewStyle } from "react-native";
import * as Haptics from "expo-haptics";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { Text } from "./components";
import { useLaunchkit } from "./theme";

/** Colores de sistema de iOS para los cuadraditos de íconos. */
export const systemColors = {
  red: "#ff3b30", orange: "#ff9500", yellow: "#ffcc00", green: "#34c759", mint: "#00c7be", teal: "#30b0c7",
  cyan: "#32ade6", blue: "#007aff", indigo: "#5856d6", purple: "#af52de", pink: "#ff2d55", gray: "#8e8e93",
} as const;

/** Sección agrupada inset (Settings de iOS). Los hijos deben ser <Cell>. */
export function GroupedSection({ header, footer, children, style }: { header?: string; footer?: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useLaunchkit();
  const items = Children.toArray(children).filter(isValidElement);
  return (
    <View style={[{ marginHorizontal: 16 }, style]}>
      {header && <Text variant="ios-footnote" tone="muted" style={s.header}>{header.toUpperCase()}</Text>}
      <View style={[s.group, { backgroundColor: colors.surface }]}>
        {items.map((child, i) => (
          <Fragment key={child.key ?? i}>
            {i > 0 && <View style={[s.separator, { backgroundColor: colors.line }]} />}
            {child}
          </Fragment>
        ))}
      </View>
      {footer && <Text variant="ios-footnote" tone="muted" style={s.footer}>{footer}</Text>}
    </View>
  );
}

type SymbolName = SymbolViewProps["name"];

/** Cuadradito de color con un SF Symbol (Android/web: Material Symbol). */
export function IconTile({ name, color, size = 29 }: { name: SymbolName; color: string; size?: number }) {
  return (
    <View style={[s.iconTile, { width: size, height: size, backgroundColor: color }]}>
      <SymbolView name={name} tintColor="#ffffff" size={size * 0.6} />
    </View>
  );
}

/** Celda de lista: ícono, título, subtítulo, detalle, chevron o switch. */
export function Cell({ title, subtitle, detail, icon, iconColor, chevron, toggle, destructive, onPress }: {
  title: string;
  subtitle?: string;
  detail?: string;
  icon?: SymbolName;
  iconColor?: string;
  chevron?: boolean;
  toggle?: { value: boolean; onValueChange: (v: boolean) => void };
  destructive?: boolean;
  onPress?: () => void;
}) {
  const { colors } = useLaunchkit();
  const content = (
    <View style={s.cell}>
      {icon && <IconTile name={icon} color={iconColor ?? colors.brand} />}
      <View style={{ flex: 1 }}>
        <Text variant="ios-body" style={destructive ? { color: colors.negative } : undefined} numberOfLines={1}>{title}</Text>
        {subtitle && <Text variant="ios-subheadline" tone="muted" numberOfLines={1}>{subtitle}</Text>}
      </View>
      {detail && <Text variant="ios-body" tone="muted">{detail}</Text>}
      {toggle && (
        <Switch
          value={toggle.value}
          onValueChange={(v) => { Haptics.selectionAsync(); toggle.onValueChange(v); }}
          trackColor={{ true: systemColors.green, false: colors.surface2 }}
          ios_backgroundColor={colors.surface2}
        />
      )}
      {chevron && !toggle && <SymbolView name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }} tintColor={colors.lineStrong} size={14} />}
    </View>
  );
  if (!onPress || toggle) return content;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { backgroundColor: colors.surface2 }}>
      {content}
    </Pressable>
  );
}

/** Control segmentado estilo iOS. */
export function SegmentedControl({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  const { colors, dark } = useLaunchkit();
  return (
    <View style={[s.segment, { backgroundColor: colors.surface2 }]}>
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => { Haptics.selectionAsync(); onChange(o); }}
            style={[s.segmentItem, active && { backgroundColor: dark ? "#636366" : colors.surface, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 2 }]}
          >
            <Text variant="ios-footnote" style={{ fontWeight: "600", color: colors.ink }}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Tarjeta simple sobre fondo agrupado. */
export function InsetCard({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useLaunchkit();
  return <View style={[{ marginHorizontal: 16, borderRadius: 12, padding: 16, backgroundColor: colors.surface }, style]}>{children}</View>;
}

const s = StyleSheet.create({
  header: { paddingHorizontal: 16, paddingBottom: 6 },
  footer: { paddingHorizontal: 16, paddingTop: 6 },
  group: { borderRadius: 12, overflow: "hidden" },
  separator: { height: StyleSheet.hairlineWidth, marginLeft: 16 },
  cell: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 44, paddingVertical: 10, paddingHorizontal: 16 },
  iconTile: { borderRadius: 7, alignItems: "center", justifyContent: "center" },
  segment: { flexDirection: "row", borderRadius: 9, padding: 2, alignSelf: "stretch" },
  segmentItem: { flex: 1, alignItems: "center", paddingVertical: 6, borderRadius: 7 },
});
