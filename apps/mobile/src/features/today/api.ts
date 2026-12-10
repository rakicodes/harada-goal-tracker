import { apiFetch } from "../../api/client";
import { TodaySchema } from "@harada-goal-tracker/shared";

export async function getToday() {
    const response = await apiFetch("today");
    return TodaySchema.parse(response);
}