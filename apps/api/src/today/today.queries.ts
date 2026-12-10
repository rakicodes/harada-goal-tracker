import { db } from "../db/index.js";
import { eq, and, or, isNull, lt, sql } from "drizzle-orm";
import { Goal } from "@harada-goal-tracker/shared";
import { goals, pillars, taskPillars, tasks } from "../db/schema.js";
import { todayIn } from "../lib/dates.js";

export async function getGoal(userId: string) {
    const [goal] = await db
                .select()
                .from(goals)
                .where(eq(goals.userId, userId))
                .limit(1);

    if (!goal) {
        throw new Error("Goal not found");
    }

    return goal;
}

export async function getPillars(userId: string) {
    const pillarsData = await db
            .select({
                id: pillars.id,
                title: pillars.title,
                position: pillars.position,
                total: sql<number>`count(${tasks.id}) filter (
                            where ${tasks.kind} = 'action' and ${tasks.archivedAt} is null
                            )`.mapWith(Number),
                completedTasks: sql<number>`count(${tasks.id}) filter (
                            where ${tasks.kind} = 'action' and ${tasks.archivedAt} is null and ${tasks.completedAt} is not null
                            )`.mapWith(Number),
            })
            .from(pillars)
            .innerJoin(goals, eq(goals.userId, userId))
            .innerJoin(taskPillars, eq(pillars.id, taskPillars.pillarId))
            .innerJoin(tasks, eq(taskPillars.taskId, tasks.id))
            .where(eq(goals.userId, userId))
            .groupBy(pillars.id)
            .orderBy(pillars.position); 

        if (!pillarsData || pillarsData.length === 0) {
            throw new Error("Pillar not found");
        }

        return pillarsData;

}

export async function getTodayActions(userId: string) {
    const todayDate = todayIn(process.env.TIMEZONE || "UTC", new Date());
    const todayActions = await db
            .select({
                id: tasks.id,
                title: tasks.title,
                pillarIds: sql<string[]>`array_agg(${taskPillars.pillarId})`,
                scheduledFor: tasks.scheduledFor,
                dueDate: tasks.dueDate,
                completedAt: tasks.completedAt,
            })
            .from(tasks)
            .innerJoin(taskPillars, eq(tasks.id, taskPillars.taskId))
            .where(and(
                eq(tasks.userId, userId),
                eq(tasks.kind, "action"),
                or(
                    eq(tasks.scheduledFor, todayDate),
                    and(
                        isNull(tasks.completedAt),
                        lt(tasks.scheduledFor, todayDate)
                    )
                )
                
            ))
            .groupBy(tasks.id);
    return todayActions;
}