import { Link, usePathname } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect } from "react-native-svg";
import { colors, spacing, touchTarget } from "../theme";

export function BottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const onToday = pathname === "/";
  const onChart = pathname === "/chart";

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.xl - 2) }]}
      accessibilityRole="tablist"
    >
      <Link href="/" asChild>
        <Pressable
          style={styles.tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: onToday }}
        >
          <CalendarIcon color={onToday ? colors.ink : colors.inkMuted} />
          <Text style={[styles.tabText, onToday && styles.tabTextActive]}>Today</Text>
        </Pressable>
      </Link>

      <View>
        <Pressable style={styles.addButton} accessibilityRole="button">
          <PlusIcon color={colors.surface} />
          <Text style={styles.addText}>Add task</Text>
        </Pressable>
      </View>

      <View>
        <Pressable
          style={styles.tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: onChart }}
        >
          <GridIcon color={onChart ? colors.ink : colors.inkMuted} />
          <Text style={[styles.tabText, onChart && styles.tabTextActive]}>Chart</Text>
        </Pressable>
      </View>
    </View>
  );
}

function CalendarIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth={1.6}>
      <Rect x={3} y={4} width={14} height={13} rx={1} />
      <Path d="M3 8h14M7 2v4M13 2v4" />
    </Svg>
  );
}

function GridIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth={1.6}>
      <Rect x={2.5} y={2.5} width={15} height={15} />
      <Path d="M7.5 2.5v15M12.5 2.5v15M2.5 7.5h15M2.5 12.5h15" />
    </Svg>
  );
}

function PlusIcon({ color }: { color: string }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={1.8}>
      <Path d="M8 2v12M2 8h12" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.xl,
    paddingTop: 10,
    backgroundColor: colors.paper,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  tab: {
    minHeight: touchTarget,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  tabText: { fontSize: 15, fontWeight: "500", color: colors.inkMuted },
  tabTextActive: { fontWeight: "700", color: colors.ink },
  addButton: {
    minHeight: 48,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  addText: { fontSize: 15, fontWeight: "500", color: colors.surface },
});