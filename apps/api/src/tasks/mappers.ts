import { Action } from "@harada-goal-tracker/shared";
import { TaskRow } from "../db/schema.js";

export  function toAction(task: Pick<TaskRow, 'id' | 'title' | 'scheduledFor' | 'dueDate' | 'completedAt'>, 
                            pillarIds: string[], 
                            today: string): Action {
    if (task.scheduledFor === null) {
        throw new Error(`Task ${task.id} has null scheduledFor date`);
    }
    return {
        id: task.id,
        title: task.title,
        kind: "action",
        pillarIds,
        scheduledFor: task.scheduledFor,
        dueDate: task.dueDate,
        completedAt: task.completedAt?.toISOString() ?? null,
        carriedOver: task.completedAt === null && task.scheduledFor < today,
    };
}