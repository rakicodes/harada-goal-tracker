import { Router } from "express";
import type { Today } from "@harada-goal-tracker/shared";
import { todayIn } from "../lib/dates.js";
import { toAction } from "../tasks/mappers.js";
import { getGoal, getPillars, getTodayActions } from "./today.queries.js";

const USER_ID = process.env.DEV_USER_ID;
if (!USER_ID) {
    throw new Error("User ID not found");
}
const TIMEZONE = process.env.TIMEZONE;
if (!TIMEZONE) {
    throw new Error("Timezone not found");
}

export const TodayRouter = Router();

TodayRouter.get("/", async (_req, res) => {
    try {
        const [goal, pillars, actions] = await Promise.all([
            getGoal(USER_ID),
            getPillars(USER_ID),
            getTodayActions(USER_ID)
        ])

        if (!goal) {
            res.status(404).json({ error: "Goal not found" });
            return;
        }

        const body: Today = {
            date: todayIn(TIMEZONE),
            goal: {
                ...goal,
                createdAt: goal.createdAt.toISOString(),
            },
            pillars: pillars.map((pillar) => (
                {
                    ...pillar
                }
            )),
            actions: actions.map((action) => (
                toAction(action, action.pillarIds, todayIn(TIMEZONE))
            ))
            ,
        }
        res.json(body);
    } catch (error) {
        console.error("GET /today failed:", error);
        res.status(500).json({ error: "Something went wrong" });
    }

})