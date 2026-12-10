import { StyleSheet, Text } from "react-native";
import type { Action, PillarSummary } from "@harada-goal-tracker/shared";
import { TaskRowBase } from "./TaskRowBase";
import { colors } from "../../../theme";

type Props = {
  action: Action;
  pillarsById: Map<string, PillarSummary>;
  onToggle?: () => void;
};

export function ActionRow({ action, pillarsById, onToggle }: Props) {
  const done = action.completedAt !== null;
  const pillar = pillarsById.get(action.pillarIds[0]);

  return (
    <TaskRowBase
      title={action.title}
      pillarLabel={pillar?.title ?? ""}
      done={done}
      onToggle={onToggle}
      meta={action.carriedOver ? "Carried over" : undefined}
      trailing={
        action.dueDate && !done ? <Text style={styles.due}>Due {action.dueDate}</Text> : null
      }
    />
  );
}

const styles = StyleSheet.create({
  due: { fontSize: 12.5, fontWeight: "500", color: colors.due },
});