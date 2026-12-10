import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "../../../theme";

type Props = { title: string; count: number; children: ReactNode };

export function TaskSection({ title, count, children }: Props) {
  if (count === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      <View style={styles.list}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 4 },
  title: { marginHorizontal: 6, fontSize: 16, color: colors.ink, fontFamily: fonts.heading },
  list: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 4 },
});