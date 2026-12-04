import { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { GoalSchema, type Goal, PillarSchema, type Pillar, TodaySchema, type Today } from "@harada-goal-tracker/shared";

export default function Index() {
  const [today, setToday] = useState<Today | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        console.log("Fetching today's data from API...");
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/today`);
        console.log("Response received:", response);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = TodaySchema.parse(await response.json());
        console.log("Parsed today data:", data);

        setToday(data);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Something went wrong";
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchGoals();
  }, []);
  

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>{today?.goal.title || "No goal found"}</Text>
      <Text>{today?.pillars.map((p) => p.title).join(", ") || "No pillars found"}</Text>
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
