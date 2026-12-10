import { Text, View, StyleSheet } from "react-native";
import { useToday } from "../features/today/useToday";

export default function Index() {
  const { data: today, isLoading, error } = useToday();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error: {error instanceof Error ? error.message : "Unknown error"}</Text>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <Text>{today?.goal.title || "No goal found"}</Text>
      <Text>{today?.pillars.map((p) => p.title).join(", ") || "No pillars found"}</Text>
      <Text>{today?.pillars.map((p) => `${p.title}: ${p.completedTasks}/${p.total} `)}</Text>
      <Text>{today?.actions.map((a) => `${a.title} (Scheduled: ${a.scheduledFor}, Due: ${a.dueDate}, Completed: ${a.completedAt}, Carried Over: ${a.carriedOver})`).join("\n") || "No actions found"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
