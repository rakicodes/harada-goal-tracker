import "dotenv/config";
import express from "express";
import { db } from "./db/index.js";
import { goals } from "./db/schema.js";
import { eq } from "drizzle-orm";
import type { Goal } from "@harada-goal-tracker/shared";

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

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});