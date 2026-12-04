import { z } from "zod";

export const GoalSchema = z.object({
  id: z.uuid("Invalid goal id format"),
  userId: z.uuid("Invalid user id format"),
  title: z.string().min(1, "Title is required"),
  createdAt: z.iso.datetime("Invalid date format"),
});

export type Goal = z.infer<typeof GoalSchema>;

export const PillarSchema = z.object({
    id: z.uuid("Invalid pillar id format"),
    goalId: z.uuid("Invalid goal id format"), 
    title: z.string().min(1, "Title is required"),
    position: z.number().int().min(0, "Position must be greater than or equal to 0").max(7, "Position must be less than or equal to 7"),
});

export type Pillar = z.infer<typeof PillarSchema>;

export const TodaySchema = z.object({
    goal: GoalSchema,
    pillars: z.array(PillarSchema),
});

export type Today = z.infer<typeof TodaySchema>;