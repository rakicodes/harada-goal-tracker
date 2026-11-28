import { z } from "zod";

export const GoalSchema = z.object({
  id: z.uuid("Invalid goal id format"),
  userId: z.uuid("Invalid user id format"),
  title: z.string().min(1, "Title is required"),
  createdAt: z.iso.datetime("Invalid date format"),
});

export type Goal = z.infer<typeof GoalSchema>;