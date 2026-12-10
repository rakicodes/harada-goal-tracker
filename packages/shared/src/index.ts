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

export const PillarSummarySchema = PillarSchema.omit({ goalId: true}).extend({
    completedTasks: z.number().int().min(0, "Completed tasks count must be greater than or equal to 0"),
    total: z.number().int().min(0, "Total tasks count must be greater than or equal to 0"),
});

export type PillarSummary = z.infer<typeof PillarSummarySchema>;

const TaskBaseSchema = z.object({
  id: z.uuid(),
  title: z.string().min(1),
  pillarIds: z.array(z.uuid()).min(1),
});

export const ActionSchema = TaskBaseSchema.extend({
  kind: z.literal("action"),
  scheduledFor: z.iso.date(),
  dueDate: z.iso.date().nullable(),
  completedAt: z.iso.datetime().nullable(),
  carriedOver: z.boolean(),
});

export type Action = z.infer<typeof ActionSchema>;

export const TodaySchema = z.object({
    date: z.string(),
    goal: GoalSchema,
    pillars: z.array(PillarSummarySchema),
    actions: z.array(ActionSchema),
});

export type Today = z.infer<typeof TodaySchema>;