import { useEffect, useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import { GoalSchema, type Goal } from "@harada-goal-tracker/shared";

export default function Index() {
  const [goal, setGoal] = useState<Goal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch goals from the API when the component mounts
  useEffect(() => {
    const fetchGoals = async () => {
      try {
        console.log("Fetching goals from API...");
        const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/goal`);
        console.log("Response received:", response);
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = GoalSchema.parse(await response.json());
        console.log("Parsed goal data:", data);

        setGoal(data);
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
      <Text>{goal?.title || "No goal found"}</Text>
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
