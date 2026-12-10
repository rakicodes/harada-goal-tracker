import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing, touchTarget } from "../../../theme";

type Props = {
  title: string;
  pillarLabel: string;
  done: boolean;
  onToggle?: () => void;  // slice 2: check off or undo
  meta?: string;          // extra text under the title, e.g. "Carried over"
  trailing?: ReactNode;   // right side: due date, routine history…
};

export function TaskRowBase({ title, pillarLabel, done, onToggle, meta, trailing }: Props) {
  const subtitle = meta ? `${pillarLabel} · ${meta}` : pillarLabel;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        disabled={!onToggle}
        style={styles.check}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done, disabled: !onToggle }}
        accessibilityLabel={title}
        hitSlop={4}
      >
        <View style={styles.circle} />  
      </Pressable>

      <View style={styles.text}>
        <Text style={[styles.title, done && styles.titleDone]} numberOfLines={2}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 56,
    paddingVertical: spacing.xs,
    paddingLeft: spacing.xs,
    paddingRight: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lineSoft,
  },
  check: {
    width: touchTarget,
    height: touchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  text: { flex: 1, gap: 2 },
  title: { fontSize: 15, fontWeight: "500", color: colors.ink },
  titleDone: { color: colors.inkSubtle },
  subtitle: { fontSize: 12, color: colors.inkMuted },
  trailing: { alignItems: "flex-end" },
});