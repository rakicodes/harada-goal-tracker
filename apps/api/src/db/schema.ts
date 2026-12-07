import { pgTable,pgEnum, text, timestamp, date, uuid, integer, check, unique, index, primaryKey } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const taskKind = pgEnum("task_kind", ["routine", "action"]);

export const goals = pgTable("goals", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  title: text("title").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const pillars = pgTable("pillars", {
  id: uuid("id").primaryKey().defaultRandom(),
  goalId: uuid("goal_id").notNull().references(() => goals.id),
  title: text("title").notNull(),
  position: integer("position").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, 
(t) => [
    check("pillars_position_check", sql`${t.position} BETWEEN 0 AND 7`),
    unique("pillars_goal_position_unique").on(t.goalId, t.position),
]
);

export const tasks = pgTable("tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  title: text("title").notNull(),
  kind: taskKind("kind").notNull(),
  recurrence: integer("recurrence").array(),
  scheduledFor: date("scheduled_for", { mode: "string" }),
  dueDate: date("due_date", { mode: "string" }),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  archivedAt: timestamp("archived_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
},
(t) => [
    check(
        "tasks_kind_fields",
        sql`(${t.kind} = 'routine' AND ${t.recurrence} IS NOT NULL AND ${t.scheduledFor} IS NULL AND ${t.dueDate} IS NULL AND ${t.completedAt} IS NULL)
        OR (${t.kind} = 'action'  AND ${t.recurrence} IS NULL AND ${t.scheduledFor} IS NOT NULL)`
    ),
    check(
      "tasks_recurrence_valid",
      sql`${t.recurrence} IS NULL OR (cardinality(${t.recurrence}) > 0 AND ${t.recurrence} <@ ARRAY[1,2,3,4,5,6,7])`
    ),
    index("tasks_user_scheduled_idx").on(t.userId, t.scheduledFor),
    ]
);

export const taskPillars = pgTable(
  "task_pillars",
  {
    taskId: uuid("task_id").notNull().references(() => tasks.id, { onDelete: "cascade" }),
    pillarId: uuid("pillar_id").notNull().references(() => pillars.id, { onDelete: "cascade" }),
  },
  (t) => [
    primaryKey({ columns: [t.taskId, t.pillarId] }),
    index("task_pillars_pillar_idx").on(t.pillarId),
  ]
);

export type TaskRow = typeof tasks.$inferSelect;