import "dotenv/config";
import express from "express";
import { db } from "./db/index.js";
import { goals, pillars, taskPillars, tasks } from "./db/schema.js";
import { eq, or, and, lt, sql, isNull } from "drizzle-orm";
import type { Goal, Pillar, Today } from "@harada-goal-tracker/shared";
import { todayIn } from "./lib/dates.js";
import { toAction } from "./tasks/mappers.js";

const devUserId = process.env.DEV_USER_ID;

if (!devUserId) {
  throw new Error("DEV_USER_ID is not set. Check apps/api/.env");
}

const app = express();
app.use(express.json());

app.get("/goal", async(req, res) => {
    try {
        const [goal] = await db
            .select()
            .from(goals)
            .where(eq(goals.userId, devUserId))
            .limit(1);

        if (!goal) {
            throw new Error("Goal not found");
        }

        const body: Goal = {
            id: goal.id,
            userId: goal.userId,
            title: goal.title,
            createdAt: goal.createdAt.toISOString(),
        };

        res.json(body);
    } catch (error) {
        console.log("GET /goal error:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.get("/pillars", async(req, res) => {
    try {
        const pillarsData = await db
            .select()
            .from(pillars);

        if (!pillarsData || pillarsData.length === 0) {
            throw new Error("Pillar not found");
        }
        
        const body: Pillar[] = pillarsData.map((pillar) => ({
            id: pillar.id,
            goalId: pillar.goalId,
            title: pillar.title,
            position: pillar.position,
        }));

        res.json(body); 
    } catch (error) {
        console.log("GET /pillars error:", error);
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.get("/today", async(req, res) => {
    try {
        const todayDate = todayIn(process.env.TIMEZONE || "UTC", new Date());
        const [goal] = await db
            .select()
            .from(goals)
            .where(eq(goals.userId, devUserId))
            .limit(1);

        if (!goal) {
            throw new Error("Goal not found");
        }

        const pillarsData = await db
            .select({
                id: pillars.id,
                title: pillars.title,
                position: pillars.position,
                total: sql<number>`count(${tasks.id}) filter (
                            where ${tasks.kind} = 'action' and ${tasks.archivedAt} is null
                            )`.mapWith(Number),
                completed: sql<number>`count(${tasks.id}) filter (
                            where ${tasks.kind} = 'action' and ${tasks.archivedAt} is null and ${tasks.completedAt} is not null
                            )`.mapWith(Number),
            })
            .from(pillars)
            .innerJoin(taskPillars, eq(pillars.id, taskPillars.pillarId))
            .innerJoin(tasks, eq(taskPillars.taskId, tasks.id))
            .where(eq(pillars.goalId, goal.id))
            .groupBy(pillars.id)
            .orderBy(pillars.position); 

        if (!pillarsData || pillarsData.length === 0) {
            throw new Error("Pillar not found");
        }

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
                eq(tasks.userId, devUserId),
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


        const body: Today = {
            goal: {
                id: goal.id,
                userId: goal.userId,
                title: goal.title,
                createdAt: goal.createdAt.toISOString(),
            },
            pillars: pillarsData.map((item) => ({
                id: item.id,
                title: item.title,
                position: item.position,
                completedTasks: Number(item.completed),
                total: Number(item.total),
            })),
            actions: todayActions.map((action) => (
                toAction(action, action.pillarIds, todayDate)
            )),
        };

        res.json(body);
    } catch (error) {
        console.log("GET /today error:", error);
        res.status(500).json({ error: "Something went wrong" });
    }   
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});