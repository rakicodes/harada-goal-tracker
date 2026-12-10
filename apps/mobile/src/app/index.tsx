import { Text, View, StyleSheet, ScrollView } from "react-native";
import { useToday } from "../features/today/useToday";
import { Screen } from "@/components/Screen";
import { TodayHeader } from "@/features/today/components/TodayHeader";
import { colors, spacing } from "@/theme";
import { TaskSection } from "@/features/today/components/TaskSection";
import { ActionRow } from "@/features/today/components/ActionRow";
import { BottomNav } from "@/components/BottomNav";

export default function Index() {
  const { data, isLoading, error } = useToday();  

  if (!data) {
    if (isLoading) {
      return (
        <View style={styles.centered}>
          <Text>Loading...</Text>
        </View>
      );
    } else {
      return (
        <View style={styles.centered}>
          <Text>Error: {error instanceof Error ? error.message : "Unknown error"}</Text>
        </View>
      );
    } 
  } else {
      <View style={styles.centered}>
        <Text>Error: {error instanceof Error ? error.message : "Unknown error"}</Text>
      </View>
  }

  const pillarsById = new Map(data.pillars.map((p) => [p.id, p]));
  const open = data.actions.filter((item) => item.completedAt===null);


  return (
    <Screen>
        <TodayHeader date={data.date} goalTitle={data.goal ? data.goal.title : "No Goal Found"}/>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {data.actions.length === 0 ? (
            <Text style={styles.empty}>Nothing planned for today.</Text>
          ) : null}
          <TaskSection title="Actions" count={open.length}>
            {
              open.map((a) => (
                <ActionRow key={a.id} action={a} pillarsById={pillarsById}/>
              ))
            }
          </TaskSection>
        </ScrollView>
        <BottomNav />
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.md,
      padding: spacing.xl,
  },
  scroll: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  empty: { 
    fontSize: 15, 
    color: colors.inkMuted, 
    textAlign: "center", 
    paddingVertical: spacing.lg 
  },
});
