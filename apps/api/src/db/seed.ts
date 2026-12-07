import "dotenv/config";
import { eq } from "drizzle-orm";
import { db, pool } from "./index.js";
import { goals, pillars, tasks, taskPillars } from "./schema.js";

const devUserId = process.env.DEV_USER_ID || "";
if (devUserId==="") {
  throw new Error("DEV_USER_ID is not set. Check apps/api/.env");
}

const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Edmonton" }); // Format: YYYY-MM-DD

const pillarTitles = [
    "today screen",
    "add task screen",
    "chart screen",
    "user authentication",
    "nice to have",
    "qa",
    "deploy", 
];

async function main() {
    await db.transaction(async (tx) => {
        let [goal] = await tx
            .select()
            .from(goals)
            .where(eq(goals.userId, devUserId))
            .limit(1);

        if (!goal) {
            [goal] = await tx
                .insert(goals)
                .values({
                    userId: devUserId,
                    title: "finish project",
                })
                .returning();
        }

        if (!goal) {
            throw new Error("Failed to create or retrieve goal");
        }

        await tx
        .insert(pillars)
        .values(pillarTitles.map((title, index) => ({
            goalId: goal.id,
            title,
            position: index,
        })))
        .onConflictDoNothing();

        const allPillars = await tx
            .select()
            .from(pillars)
            .where(eq(pillars.goalId, goal.id));
        
        const byPosition = new Map(allPillars.map((pillar) => [pillar.position, pillar.id]));
        const existing = await tx
            .select({ id:  tasks.id })
            .from(tasks)
            .where(eq(tasks.userId, devUserId))
            .limit(1);

        if (!existing.length) {
            const sampleTasks = [
                {
                    title: "add tasks to today screen",
                    position: 0,
                    kind: "action",
                    scheduledFor: today,
                },
                {
                    title: "add routine to today screen",
                    position: 0,
                    kind: "action",
                    scheduledFor: today,
                },
                {
                    title: "add form to add task",
                    position: 1,
                    kind: "action",
                    scheduledFor: today,
                }
            ] as const;
            for (const s of sampleTasks) {
                const [task] = await tx
                    .insert(tasks)
                    .values({
                        userId: devUserId,
                        title: s.title,
                        kind: s.kind,
                        scheduledFor: s.scheduledFor,
                    })
                    .returning();

                if (!task) {
                    throw new Error("Failed to create task");
                }
                
                await tx
                    .insert(taskPillars)
                    .values({
                        taskId: task.id,
                        pillarId: byPosition.get(s.position)!,
                    });
            }
           
        }
    });

    console.log("Database seeded successfully.");

}

main()
    .catch((error) => {
        console.error("Error seeding database:", error);
        process.exit(1);
    })
    .finally(() => {
        pool.end();
    });