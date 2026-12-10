import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "../../../theme";

type Props = { date: string; goalTitle: string };

export function TodayHeader({ date, goalTitle }: Props) {
  const label = new Date(`${date}T12:00:00`).toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{label}</Text>
      <Text style={styles.goal} accessibilityRole="header">{goalTitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 10, gap: 2 },
  date: { fontSize: 13, color: colors.inkMuted, fontFamily: fonts.body },
  goal: { fontSize: 22, color: colors.ink, fontFamily: fonts.heading },
});